begin;

create function public.save_project(
  p_id uuid, p_title text, p_description text, p_category text, p_skills text[], p_stipend bigint,
  p_duration integer, p_deadline timestamptz, p_positions integer, p_experience text, p_mode text
) returns uuid language plpgsql security definer set search_path = '' as $$
declare current_user_id uuid := auth.uid(); project_id uuid; business_name text; existing public.projects;
begin
  if niyojio_private.role() is distinct from 'business' then raise exception using errcode='42501',message='A business account is required'; end if;
  if p_deadline is null or p_deadline <= clock_timestamp() or p_deadline > now() + interval '1 year' then raise exception using errcode='22023',message='Set a future deadline within one year'; end if;
  if not exists(select 1 from public.project_categories where slug=p_category and enabled) then raise exception using errcode='22023',message='Choose an available category'; end if;
  if exists(select 1 from unnest(p_skills) as skill where skill is null or char_length(btrim(skill)) not between 1 and 50) then raise exception using errcode='22023',message='List valid skills of up to 50 characters'; end if;
  select name into strict business_name from public.business_profiles where user_id=current_user_id;
  if p_id is null then
    perform 1 from public.users where id=current_user_id for update;
    if (select count(*) from public.projects where business_id=current_user_id and created_at > now()-interval '1 day') >= 20 then raise exception using errcode='22023',message='Daily posting limit reached'; end if;
    insert into public.projects(business_id,company,title,description,category_slug,skills,stipend_paise,duration_weeks,deadline,positions,experience,work_mode)
    values(current_user_id,business_name,btrim(p_title),btrim(p_description),p_category,p_skills,p_stipend,p_duration,p_deadline,p_positions,p_experience,p_mode) returning id into project_id;
  else
    select * into existing from public.projects where id=p_id and business_id=current_user_id and status='open' for update;
    if not found then raise exception using errcode='42501',message='This project cannot be edited'; end if;
    if existing.filled_positions > p_positions then raise exception using errcode='22023',message='Positions cannot be lower than the number of hires'; end if;
    if (p_title,p_description,p_stipend,p_duration,p_mode) is distinct from (existing.title,existing.description,existing.stipend_paise,existing.duration_weeks,existing.work_mode)
      and exists(select 1 from public.applications a where a.project_id=p_id and a.status<>'declined') then
      raise exception using errcode='22023',message='The title, deliverables, stipend, duration, and work mode are locked once students apply';
    end if;
    update public.projects set title=btrim(p_title),description=btrim(p_description),category_slug=p_category,skills=p_skills,stipend_paise=p_stipend,
      duration_weeks=p_duration,deadline=p_deadline,positions=p_positions,experience=p_experience,work_mode=p_mode
    where id=p_id returning id into project_id;
  end if;
  return project_id;
end $$;

create function public.close_project(p_project uuid) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not niyojio_private.owns_project(p_project) then raise exception using errcode='42501',message='This project does not belong to your account'; end if;
  update public.projects set status='closed' where id=p_project and status='open';
  if not found then raise exception using errcode='22023',message='This project is not open'; end if;
end $$;

create function public.submit_application(p_project uuid, p_note text) returns uuid language plpgsql security definer set search_path = '' as $$
declare project public.projects; student_name text; result uuid; current_user_id uuid := auth.uid();
begin
  if niyojio_private.role() is distinct from 'student' then raise exception using errcode='42501',message='A student account is required'; end if;
  perform 1 from public.users where id=current_user_id for update;
  if (select count(*) from public.applications where student_id=current_user_id and created_at > now()-interval '1 day') >= 30 then raise exception using errcode='22023',message='Daily application limit reached'; end if;
  select * into project from public.projects where id=p_project for update;
  if not found or project.status <> 'open' or project.deadline <= clock_timestamp() or not project.available or not niyojio_private.active_business(project.business_id)
  then raise exception using errcode='22023',message='Applications for this project are closed'; end if;
  select name into strict student_name from public.student_profiles where user_id=current_user_id;
  insert into public.applications(project_id,student_id,applicant_name,note) values(p_project,current_user_id,student_name,btrim(p_note)) returning id into result;
  insert into public.notifications(user_id,kind,title) values(project.business_id,'application','New application for '||project.title);
  return result;
exception when unique_violation then
  raise exception using errcode='23505',message='You have already applied to this project';
end $$;

create function public.review_application(p_application uuid,p_accept boolean) returns uuid language plpgsql security definer set search_path = '' as $$
declare project public.projects; application public.applications; new_contract uuid; commission integer;
begin
  if p_accept is null then raise exception using errcode='22023',message='Choose whether to accept or decline'; end if;
  select p.* into project from public.projects p join public.applications a on a.project_id=p.id where a.id=p_application for update of p;
  if not found or not niyojio_private.owns_project(project.id) then raise exception using errcode='42501',message='You cannot review this application'; end if;
  select * into strict application from public.applications where id=p_application for update;
  if application.status <> 'submitted' then raise exception using errcode='22023',message='This application has already been reviewed'; end if;
  if p_accept then
    if project.status <> 'open' or project.deadline <= clock_timestamp() then raise exception using errcode='22023',message='The project is not open for hiring'; end if;
    if not project.available then raise exception using errcode='22023',message='All positions have been filled'; end if;
    if not exists(select 1 from public.users where id=application.student_id and role='student' and active) then
      raise exception using errcode='22023',message='The applicant’s account is not active';
    end if;
    select commission_bps into strict commission from public.platform_settings where id;
    insert into public.contracts(application_id,project_id,business_id,student_id,student_name,company,stipend_paise,commission_bps)
    values(application.id,project.id,project.business_id,application.student_id,application.applicant_name,project.company,project.stipend_paise,commission)
    returning id into new_contract;
    update public.projects set filled_positions=filled_positions+1 where id=project.id;
    update public.applications set status='accepted' where id=application.id;
  else update public.applications set status='declined' where id=application.id; end if;
  insert into public.notifications(user_id,kind,title) values(application.student_id,'hiring',case when p_accept then 'Application accepted: ' else 'Application declined: ' end||project.title);
  return new_contract;
end $$;

create function public.deliver_contract(p_contract uuid,p_note text) returns void language plpgsql security definer set search_path = '' as $$
declare recipient uuid;
begin
  if niyojio_private.role() is distinct from 'student' then raise exception using errcode='42501',message='A student account is required'; end if;
  if char_length(btrim(coalesce(p_note,''))) not between 1 and 2000 then raise exception using errcode='22023',message='Describe your deliverables'; end if;
  update public.contracts set status='submitted',delivery_note=btrim(p_note),delivered_at=now()
    where id=p_contract and student_id=auth.uid() and status='active' returning business_id into recipient;
  if not found then raise exception using errcode='42501',message='This contract cannot accept a delivery'; end if;
  insert into public.notifications(user_id,kind,title) values(recipient,'delivery','A student submitted project deliverables');
end $$;

create function public.approve_contract(p_contract uuid) returns void language plpgsql security definer set search_path = '' as $$
declare recipient uuid;
begin
  if niyojio_private.role() is distinct from 'business' then raise exception using errcode='42501',message='A business account is required'; end if;
  update public.contracts set status='approved',approved_at=now() where id=p_contract and business_id=auth.uid() and status='submitted' returning student_id into recipient;
  if not found then raise exception using errcode='42501',message='Only submitted work on your contracts can be approved'; end if;
  insert into public.notifications(user_id,kind,title) values(recipient,'delivery','Work approved; payment has not been verified');
end $$;

create function public.send_contract_message(p_contract uuid,p_body text) returns uuid language plpgsql security definer set search_path = '' as $$
declare current_user_id uuid := auth.uid(); recipient uuid; result uuid;
begin
  if not niyojio_private.contract_party(p_contract) then raise exception using errcode='42501',message='You are not a participant'; end if;
  perform 1 from public.users where id=current_user_id for update;
  if (select count(*) from public.messages where sender_id=current_user_id and created_at > now()-interval '1 minute') >= 15 then raise exception using errcode='22023',message='Message limit reached; try again in a minute'; end if;
  select case when student_id=current_user_id then business_id else student_id end into strict recipient from public.contracts where id=p_contract;
  insert into public.messages(contract_id,sender_id,body) values(p_contract,current_user_id,btrim(p_body)) returning id into result;
  insert into public.notifications(user_id,kind,title) values(recipient,'message','You have a new project message');
  return result;
end $$;

create function public.mark_contract_messages_read(p_contract uuid) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not niyojio_private.contract_party(p_contract) then raise exception using errcode='42501',message='You are not a participant'; end if;
  update public.messages set read_at=now() where contract_id=p_contract and sender_id<>auth.uid() and read_at is null;
end $$;

create function public.read_notifications() returns void language plpgsql security definer set search_path = '' as $$
begin
  if niyojio_private.role() is null then raise exception using errcode='42501',message='An active account is required'; end if;
  update public.notifications set read_at=now() where user_id=auth.uid() and read_at is null;
end $$;

create function niyojio_private.guard_certificate() returns trigger language plpgsql set search_path = '' as $$
begin
  if new.revoked_at is not null then return new; end if;
  if not exists(select 1 from public.contracts c join public.payments p on p.contract_id=c.id
    where c.id=new.contract_id and c.status='settled' and c.approved_at is not null and p.status='captured' and p.captured_at is not null
    and p.provider_order_id is not null and p.provider_payment_id is not null and p.refunded_paise=0 and p.amount_paise=c.stipend_paise)
  then raise exception using errcode='22023',message='Certificate requires approved and settled work'; end if;
  return new;
end $$;
revoke execute on function niyojio_private.guard_certificate() from public;
create trigger niyojio_certificate_gate before insert or update of contract_id,revoked_at on public.certificates for each row execute function niyojio_private.guard_certificate();

create function public.admin_moderate_project(p_project uuid) returns void language plpgsql security definer set search_path = '' as $$
begin
  if niyojio_private.role() is distinct from 'admin' then raise exception using errcode='42501',message='An admin account is required'; end if;
  update public.projects set status='moderated' where id=p_project and status in ('open','closed');
  if not found then raise exception using errcode='22023',message='Only open or closed projects can be hidden'; end if;
end $$;

create function public.admin_verify_business(p_business uuid,p_decision text) returns void language plpgsql security definer set search_path = '' as $$
begin
  if niyojio_private.role() is distinct from 'admin' then raise exception using errcode='42501',message='An admin account is required'; end if;
  if p_decision is null or p_decision not in ('verified','rejected') then raise exception using errcode='22023',message='Choose a verification decision'; end if;
  update public.business_profiles set verification=p_decision where user_id=p_business;
  if not found then raise exception using errcode='22023',message='Business not found'; end if;
end $$;

revoke execute on function public.save_project(uuid,text,text,text,text[],bigint,integer,timestamptz,integer,text,text),
  public.close_project(uuid),public.submit_application(uuid,text),public.review_application(uuid,boolean),
  public.deliver_contract(uuid,text),public.approve_contract(uuid),public.send_contract_message(uuid,text),
  public.mark_contract_messages_read(uuid),public.read_notifications(),public.admin_moderate_project(uuid),public.admin_verify_business(uuid,text) from public,anon,authenticated;
grant execute on function public.save_project(uuid,text,text,text,text[],bigint,integer,timestamptz,integer,text,text),
  public.close_project(uuid),public.submit_application(uuid,text),public.review_application(uuid,boolean),
  public.deliver_contract(uuid,text),public.approve_contract(uuid),public.send_contract_message(uuid,text),
  public.mark_contract_messages_read(uuid),public.read_notifications(),public.admin_moderate_project(uuid),public.admin_verify_business(uuid,text) to authenticated;

do $$
declare rel text;
begin
  if exists(select 1 from pg_publication where pubname='supabase_realtime') then
    foreach rel in array array['messages','notifications','applications','contracts'] loop
      if not exists(select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename=rel) then
        execute format('alter publication supabase_realtime add table public.%I',rel);
      end if;
    end loop;
  end if;
end $$;
commit;
