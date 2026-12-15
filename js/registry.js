// 콘텐츠 등록소. content/*.js 파일이 MATH.addCourse(...)로 과목과 단원을 등록한다.
// 파일로 직접 열어도(file://) 동작하도록 fetch 대신 <script> 로딩을 쓴다.
window.MATH = {
  courses: [],
  topics: {},
  addCourse(course) {
    const ids = [];
    for (const t of course.topics) {
      if (this.topics[t.id]) throw new Error('중복된 단원 id: ' + t.id);
      t.courseId = course.id;
      this.topics[t.id] = t;
      ids.push(t.id);
    }
    this.courses.push({ ...course, topics: ids });
  },
  // 기존 과목 끝에 새 단원을 추가한다 (기존 단원 id·문제 순서를 건드리지 않음).
  addTopics(courseId, topics) {
    const c = this.courses.find((x) => x.id === courseId);
    if (!c) throw new Error('없는 과목 id: ' + courseId);
    for (const t of topics) {
      if (this.topics[t.id]) throw new Error('중복된 단원 id: ' + t.id);
      t.courseId = courseId;
      this.topics[t.id] = t;
      c.topics.push(t.id);
    }
  },
  // 보강 파일(content/x_*.js)이 기존 단원 뒤에 증명·예시·문제를 덧붙인다.
  // 문제는 항상 끝에 붙인다: 채점 기록이 '단원id#순번'으로 저장되기 때문.
  extend(id, more) {
    const t = this.topics[id];
    if (!t) throw new Error('없는 단원 id: ' + id);
    ['proofs', 'examples', 'problems'].forEach((k) => { if (more[k]) t[k] = t[k].concat(more[k]); });
    if (more.easy) t.easy = more.easy; // '쉽게 말하면' 풀어쓴 설명
  },
};
