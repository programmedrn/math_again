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
};
