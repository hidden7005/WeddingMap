-- 로그인 사용자가 아닌 변경(관리 스크립트·일괄 정리)은 "마지막 수정자"를 비운다.
-- 예전에는 이전 수정자를 그대로 두어, 일괄 정리한 날짜에 회원 이름이 붙어 보였다.
create or replace function public.set_row_meta()
returns trigger
language plpgsql
as $$
begin
  new.updated_at := now();
  new.updated_by := auth.uid();
  return new;
end;
$$;
