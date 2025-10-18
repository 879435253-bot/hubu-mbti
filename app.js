const infoForm = document.getElementById('infoForm');
const quizModal = document.getElementById('quizModal');
const quizArea = document.getElementById('quizArea');
const submitQuiz = document.getElementById('submitQuiz');
const closeQuiz = document.getElementById('closeQuiz');
const posterSection = document.getElementById('posterSection');
const downloadPoster = document.getElementById('downloadPoster');
const backHome = document.getElementById('backHome');

// Render quiz when form submitted
infoForm.addEventListener('submit', (e)=>{
  e.preventDefault();
  MBTI.renderQuiz(quizArea);
  quizModal.classList.remove('hidden');
});

closeQuiz.addEventListener('click', ()=> quizModal.classList.add('hidden'));

submitQuiz.addEventListener('click', ()=>{
  // collect values
  const values = [];
  for(let i=0;i<24;i++){
    const sel = document.querySelector(`input[name="q${i}"]:checked`);
    if(!sel){ alert('还有题目未作答'); return; }
    values.push(Number(sel.value));
  }
  const {type} = MBTI.computeMBTI(values);

  const name = document.getElementById('name').value.trim();
  const college = document.getElementById('college').value.trim();
  const studentId = document.getElementById('studentId').value.trim();
  const gender = document.querySelector('input[name="gender"]:checked')?.value;

  // Save locally
  const rec = {name, college, studentId, gender, mbti:type, ts: Date.now()};
  const list = JSON.parse(localStorage.getItem('hubu_mbti_records')||'[]');
  // remove duplicates by studentId
  const filtered = list.filter(x=>x.studentId!==studentId);
  filtered.push(rec);
  localStorage.setItem('hubu_mbti_records', JSON.stringify(filtered));

  // TODO: send to Supabase/Firebase here if configured (see README)
  try { confetti(); }catch(e){}
  quizModal.classList.add('hidden');
  posterSection.classList.remove('hidden');
  const url = Poster.drawPoster({name, college, mbti:type});
  const a = downloadPoster;
  a.href = url;
});

backHome.addEventListener('click', ()=>{
  posterSection.classList.add('hidden');
  infoForm.reset();
  window.scrollTo({top:0, behavior:'smooth'});
});
