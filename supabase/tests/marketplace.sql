-- Run with psql -v ON_ERROR_STOP=1 against a disposable migrated database.
begin;

insert into auth.users(id, email, raw_user_meta_data) values
 ('10000000-0000-4000-8000-000000000001','business@example.test','{"niyojio_role":"business","display_name":"Test Business"}'),
 ('10000000-0000-4000-8000-000000000002','student@example.test','{"niyojio_role":"student","display_name":"First Student"}'),
 ('10000000-0000-4000-8000-000000000003','other@example.test','{"niyojio_role":"student","display_name":"Other Student"}'),
 ('10000000-0000-4000-8000-000000000004','admin@example.test','{}');
insert into public.users(id,role) values ('10000000-0000-4000-8000-000000000004','admin');

do $$ begin
  begin
    insert into auth.users(id,email,raw_user_meta_data) values
      ('10000000-0000-4000-8000-000000000005','forged@example.test','{"niyojio_role":"admin","display_name":"Forged Admin"}');
    raise exception 'Admin signup must fail';
  exception when invalid_parameter_value then null; end;
end $$;

set local role authenticated;
select set_config('request.jwt.claim.sub','10000000-0000-4000-8000-000000000001',true);
select set_config('test.project', public.save_project(null,'Local test project','Deliver a written accessibility review.',
  'design',array['Accessibility'],500000,2,now()+interval '1 day',1,'beginner','Remote')::text,true);
select set_config('test.expired', public.save_project(null,'Closing test project','Deliver a second accessibility review.',
  'design',array['Accessibility'],500000,2,now()+interval '1 day',1,'beginner','Remote')::text,true);

set local role anon;
do $$ begin
  if not exists(select from public.projects where id=current_setting('test.project')::uuid) then raise exception 'Published project not visible'; end if;
  begin
    perform public.submit_application(current_setting('test.project')::uuid,'Anonymous application');
    raise exception 'Anonymous write unexpectedly succeeded';
  exception when insufficient_privilege then null; end;
end $$;

set local role authenticated;
select set_config('request.jwt.claim.sub','10000000-0000-4000-8000-000000000002',true);
insert into public.saved_projects(student_id,project_id) values (auth.uid(),current_setting('test.project')::uuid);
select set_config('test.first', public.submit_application(current_setting('test.project')::uuid,'I can review it.')::text,true);
select set_config('test.late', public.submit_application(current_setting('test.expired')::uuid,'I can review it.')::text,true);
do $$ begin
  begin
    update public.users set role='admin' where id=auth.uid();
    raise exception 'Account role was writable';
  exception when insufficient_privilege then null; end;
  begin
    perform public.admin_moderate_project(current_setting('test.project')::uuid);
    raise exception 'Student unexpectedly moderated a project';
  exception when insufficient_privilege then null; end;
  begin
    perform public.submit_application(current_setting('test.project')::uuid,'Duplicate application');
    raise exception 'Duplicate application accepted';
  exception when unique_violation then null; end;
end $$;

set local role authenticated;
select set_config('request.jwt.claim.sub','10000000-0000-4000-8000-000000000003',true);
select set_config('test.second', public.submit_application(current_setting('test.project')::uuid,'I can also review it.')::text,true);
do $$ begin
  if exists(select from public.applications where id=current_setting('test.first')::uuid) then raise exception 'Cross-student application leak'; end if;
  if exists(select from public.saved_projects) then raise exception 'Cross-student bookmark leak'; end if;
  if exists(select from public.student_profiles where user_id='10000000-0000-4000-8000-000000000002') then raise exception 'Cross-student profile leak'; end if;
end $$;

reset role;
update public.projects set deadline=now()-interval '1 minute' where id=current_setting('test.expired')::uuid;
set local role authenticated;
select set_config('request.jwt.claim.sub','10000000-0000-4000-8000-000000000001',true);
select set_config('test.contract', public.review_application(current_setting('test.first')::uuid,true)::text,true);
do $$ begin
  if not exists(select from public.student_profiles where user_id='10000000-0000-4000-8000-000000000002') then raise exception 'Business cannot read applicant profile'; end if;
  begin
    perform public.review_application(current_setting('test.second')::uuid,true);
    raise exception 'Capacity was exceeded';
  exception when invalid_parameter_value then null; end;
  begin
    perform public.review_application(current_setting('test.late')::uuid,true);
    raise exception 'Expired project accepted a hire';
  exception when invalid_parameter_value then null; end;
end $$;

select set_config('request.jwt.claim.sub','10000000-0000-4000-8000-000000000002',true);
select public.send_contract_message(current_setting('test.contract')::uuid,'A project update.');
select public.deliver_contract(current_setting('test.contract')::uuid,'The review is ready.');
select set_config('request.jwt.claim.sub','10000000-0000-4000-8000-000000000003',true);
do $$ begin
  if exists(select from public.messages) or exists(select from public.contracts) then raise exception 'Nonparticipant read contract data'; end if;
  begin
    perform public.send_contract_message(current_setting('test.contract')::uuid,'Not a participant');
    raise exception 'Nonparticipant sent a message';
  exception when insufficient_privilege then null; end;
end $$;
select set_config('request.jwt.claim.sub','10000000-0000-4000-8000-000000000001',true);
select public.approve_contract(current_setting('test.contract')::uuid);
select public.mark_contract_messages_read(current_setting('test.contract')::uuid);
do $$ begin
  if not exists(select from public.messages where read_at is not null) then raise exception 'Message read status not persisted'; end if;
  if not exists(select from public.contracts where id=current_setting('test.contract')::uuid and status='approved') or exists(select from public.payments) then
    raise exception 'Approval must not settle or create payment';
  end if;
  begin
    insert into public.payments(contract_id,amount_paise,commission_paise,status) values(current_setting('test.contract')::uuid,500000,0,'captured');
    raise exception 'Business wrote a payment record';
  exception when insufficient_privilege then null; end;
end $$;

reset role;
do $$ begin
  begin
    insert into public.certificates(contract_id) values(current_setting('test.contract')::uuid);
    raise exception 'Unpaid work received a certificate';
  exception when invalid_parameter_value then null; end;
end $$;

set local role authenticated;
select set_config('request.jwt.claim.sub','10000000-0000-4000-8000-000000000004',true);
select public.admin_verify_business('10000000-0000-4000-8000-000000000001','verified');
select public.admin_moderate_project(current_setting('test.project')::uuid);
do $$ begin
  if not exists(select from public.projects where id=current_setting('test.project')::uuid and status='moderated') then raise exception 'Admin moderation did not persist'; end if;
  if not exists(select from public.business_profiles where user_id='10000000-0000-4000-8000-000000000001' and verification='verified') then raise exception 'Admin verification did not persist'; end if;
end $$;

set local role anon;
do $$ begin
  if exists(select from public.projects where id in (current_setting('test.project')::uuid,current_setting('test.expired')::uuid)) then
    raise exception 'Moderated or expired project visible anonymously';
  end if;
end $$;
rollback;
