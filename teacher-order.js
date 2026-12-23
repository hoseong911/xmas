/* 선생님 고르기 목록의 순서 (teacher.html, index.html 공통)
   교장, 교감 선생님을 맨 위에 두고 나머지는 이름 가나다순이다.
   교장, 교감인지는 담당 칸(subject)의 첫머리로 안다('교장선생님', '교감' 등).
   어드민의 순서(order)는 여기서 쓰지 않는다. */

function rank(t) {
  const s = String(t.subject || '').trim();
  if (s.startsWith('교장')) return 0;
  if (s.startsWith('교감')) return 1;
  return 2;
}

/** 원본은 두고 정렬한 새 배열을 돌려준다. */
export function sortTeachers(list) {
  return [...list].sort((a, b) =>
    rank(a) - rank(b) || String(a.name).localeCompare(String(b.name), 'ko'));
}
