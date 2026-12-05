(()=>{
'use strict';
const $=id=>document.getElementById(id), KEY='myStudyPlanner_v2', OLD_KEY='myStudyPlanner_v1';
const defaults=[
['05:30','06:00','Thức dậy, vệ sinh cá nhân và thể dục nhẹ','Sinh hoạt'],
['06:00','06:30','Ôn từ vựng tiếng Trung cũ','Tiếng Trung'],
['06:30','07:00','Ăn sáng, chuẩn bị học','Sinh hoạt'],
['07:00','08:30','Hán Ngữ 1 – học từ vựng, chữ Hán và pinyin','Hán Ngữ 1'],
['08:30','08:45','Nghỉ giải lao','Nghỉ ngơi'],
['08:45','10:15','LEDU 1 – học từ vựng và đọc hiểu','LEDU 1'],
['10:15','10:30','Nghỉ giải lao','Nghỉ ngơi'],
['10:30','11:30','Nghe – Nói 1 – từ vựng và phát âm','Nghe – Nói 1'],
['11:30','12:30','Ăn trưa, nghỉ ngơi','Sinh hoạt'],
['12:30','13:00','Ngủ trưa','Nghỉ ngơi'],
['13:00','14:00','Kiểm tra từ vựng cả 3 giáo trình','Tiếng Trung'],
['14:00','14:15','Nghỉ giải lao','Nghỉ ngơi'],
['14:15','15:15','Triết học – học đề cương và câu hỏi ôn thi','Triết học'],
['15:15','15:30','Nghỉ giải lao','Nghỉ ngơi'],
['15:30','16:30','Viết chữ Hán, đặt câu và dịch','Tiếng Trung'],
['16:30','18:30','Vận động, tắm rửa và ăn tối','Sinh hoạt'],
['18:30','19:30','Ôn những từ vựng chưa thuộc','Tiếng Trung'],
['19:30','19:45','Nghỉ giải lao','Nghỉ ngơi'],
['19:45','20:30','Luyện nghe và nói tiếng Trung','Nghe – Nói 1'],
['20:30','20:45','Nghỉ giải lao','Nghỉ ngơi'],
['20:45','21:15','Tin học, AI hoặc kỹ năng cá nhân','Kỹ năng'],
['21:15','21:45','Tổng kết kiến thức và tự kiểm tra','Ôn tập'],
['21:45','22:00','Chuẩn bị kế hoạch ngày mai','Sinh hoạt'],
['22:00','22:25','Vệ sinh cá nhân, thư giãn và đi ngủ','Nghỉ ngơi']
].map((x,i)=>({id:'new'+i,start:x[0],end:x[1],name:x[2],category:x[3]}));
const philosophyTopics=[
{title:'Nguyên lý về mối liên hệ phổ biến',items:['Khái niệm mối liên hệ và mối liên hệ phổ biến','Các tính chất: tính khách quan, tính phổ biến, tính đa dạng và phong phú','Ý nghĩa phương pháp luận: quan điểm toàn diện và quan điểm lịch sử – cụ thể'],question:'Trình bày nguyên lý về mối liên hệ phổ biến và ý nghĩa phương pháp luận.'},
{title:'Nguyên lý về sự phát triển',items:['Khái niệm phát triển; phân biệt vận động và phát triển','Các tính chất: tính khách quan, tính phổ biến, tính kế thừa và tính đa dạng','Ý nghĩa phương pháp luận: quan điểm phát triển; chống bảo thủ, trì trệ và chủ quan nóng vội'],question:'Trình bày nguyên lý về sự phát triển và ý nghĩa phương pháp luận.'},
{title:'Hình thái kinh tế – xã hội',items:['Khái niệm hình thái kinh tế – xã hội','Các yếu tố cơ bản: lực lượng sản xuất, quan hệ sản xuất và kiến trúc thượng tầng','Mối quan hệ giữa lực lượng sản xuất và quan hệ sản xuất','Mối quan hệ giữa cơ sở hạ tầng và kiến trúc thượng tầng'],question:'Vì sao hình thái kinh tế – xã hội là một quá trình lịch sử – tự nhiên?',answer:'Vì sự vận động và phát triển của xã hội tuân theo các quy luật khách quan. Sự thay đổi của lực lượng sản xuất tác động đến quan hệ sản xuất; cơ sở kinh tế và kiến trúc thượng tầng cũng vận động trong mối liên hệ. Con người là chủ thể hoạt động xã hội, nhưng hoạt động trong những điều kiện và quy luật lịch sử nhất định. Vì vậy, sự thay thế các hình thái kinh tế – xã hội không diễn ra tùy ý mà gắn với điều kiện lịch sử cụ thể.'}
];
let data={tasks:defaults,done:{},words:[],philoDone:{}},editing=null,toastTimer;
try{const saved=JSON.parse(localStorage.getItem(KEY));if(saved)data={...data,...saved};else{const old=JSON.parse(localStorage.getItem(OLD_KEY)||'null');if(old){data.words=old.words||[];}}}catch(e){}
if(!Array.isArray(data.tasks)||!data.tasks.length)data.tasks=defaults;
if(!Array.isArray(data.words))data.words=[];if(!data.philoDone)data.philoDone={};
const dateKey=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(data));$('saveStatus').textContent='✓ Đã lưu trên thiết bị'}catch(e){$('saveStatus').textContent='Không thể lưu dữ liệu'}};
const doneSet=()=>new Set(data.done[dateKey()]||[]),sorted=()=>[...data.tasks].sort((a,b)=>a.start.localeCompare(b.start)),pct=()=>data.tasks.length?Math.round(doneSet().size/data.tasks.length*100):0;
function toast(msg){$('toast').textContent=msg;$('toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,2600)}
function taskHTML(t){const done=doneSet().has(t.id);return `<article class="task ${done?'done':''}"><input class="check" type="checkbox" data-check="${esc(t.id)}" ${done?'checked':''} aria-label="Hoàn thành"><div class="task-main"><div class="task-meta"><span class="time">${esc(t.start)} – ${esc(t.end)}</span><span class="tag">${esc(t.category)}</span></div><div class="task-name">${esc(t.name)}</div></div><button class="icon-btn" data-edit="${esc(t.id)}" aria-label="Sửa hoạt động">✎</button></article>`}
function renderTasks(){const html=sorted().map(taskHTML).join('')||'<div class="empty">Chưa có hoạt động.</div>';$('homeTasks').innerHTML=html;$('allTasks').innerHTML=html;const d=doneSet().size,n=data.tasks.length,p=pct();$('percent').textContent=p+'%';$('mainbar').style.width=p+'%';$('donecount').textContent=`${d}/${n} nhiệm vụ hoàn thành`;$('statTasks').textContent=n;$('statDone').textContent=d;$('statWords').textContent=data.words.length;$('weekToday').textContent=p+'%';$('weekTodayBar').style.width=p+'%'}
function renderStats(){const now=new Date(),arr=[];for(let i=6;i>=0;i--){const d=new Date(now);d.setDate(now.getDate()-i);const key=dateKey(d),n=data.tasks.length,done=(data.done[key]||[]).length;arr.push({label:['CN','T2','T3','T4','T5','T6','T7'][d.getDay()],p:n?Math.min(100,Math.round(done/n*100)):0,done})}$('weekChart').innerHTML=arr.map((x,i)=>`<div class="daybar ${i===6?'today':''}"><span class="tiny muted">${x.p}%</span><div class="fill" style="height:${Math.max(4,x.p)}%"></div><span class="tiny muted">${x.label}</span></div>`).join('');$('weekDone').textContent=arr.reduce((a,x)=>a+x.done,0);$('activeDays').textContent=arr.filter(x=>x.done>0).length}
function renderWords(){const q=$('wordSearch').value.toLowerCase(),book=$('bookFilter').value;const words=data.words.filter(w=>(w.hanzi+w.pinyin+w.meaning+w.level+w.book).toLowerCase().includes(q)&&(book==='Tất cả giáo trình'||(w.book||'Chưa phân loại')===book));$('wordCount').textContent=data.words.length+' từ';$('wordList').innerHTML=words.length?words.map(w=>`<div class="word"><div style="min-width:0"><div class="word-hanzi">${esc(w.hanzi)} <span class="muted" style="font-size:14px;font-weight:400">${esc(w.pinyin)}</span></div><div class="word-meaning">${esc(w.meaning)}</div><div class="tiny muted">${esc(w.book||'Chưa phân loại')} · ${esc(w.level||'Chưa phân loại')}</div></div><button class="icon-btn" data-word-delete="${esc(w.id)}">Xóa</button></div>`).join(''):'<div class="empty">Chưa có từ phù hợp. Hãy thêm từ hoặc đổi bộ lọc.</div>'}
function renderPhilosophy(){ $('philoContent').innerHTML=philosophyTopics.map((t,i)=>`<article class="panel philo-card"><h3>${i+1}. ${esc(t.title)}</h3><div class="tiny muted">Nội dung cần ôn</div>${t.items.map((x,j)=>`<label class="philo-item"><input type="checkbox" data-philo="${i}-${j}" ${(data.philoDone[i+'-'+j]?'checked':'')}> <span>${esc(x)}</span></label>`).join('')}<div class="question"><b>Câu hỏi tự luận</b><p>${esc(t.question)}</p>${t.answer?`<details><summary>Xem gợi ý trả lời</summary><p>${esc(t.answer)}</p><p class="tiny muted">Đây là gợi ý khái quát; hãy đối chiếu với giáo trình và bài giảng của giảng viên.</p></details>`:''}</div></article>`).join('')}
function render(){ $('today').textContent=new Intl.DateTimeFormat('vi-VN',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(new Date());renderTasks();renderStats();renderWords();renderPhilosophy()}
function tab(name){document.querySelectorAll('.section').forEach(s=>s.classList.toggle('active',s.id===name));document.querySelectorAll('.tab').forEach(b=>b.classList.toggle('active',b.dataset.tab===name))}
document.querySelector('.tabs').addEventListener('click',e=>{const b=e.target.closest('[data-tab]');if(b)tab(b.dataset.tab)});document.querySelectorAll('[data-goto]').forEach(b=>b.addEventListener('click',()=>tab(b.dataset.goto)));
function editTask(id){editing=id;const t=data.tasks.find(x=>x.id===id);$('modalTitle').textContent=t?'Sửa hoạt động':'Thêm hoạt động';$('taskName').value=t?.name||'';$('taskStart').value=t?.start||'07:00';$('taskEnd').value=t?.end||'08:00';$('taskCategory').value=t?.category||'Tiếng Trung';$('deleteTask').hidden=!t;$('modal').classList.add('show')}
$('addTask').addEventListener('click',()=>editTask(null));$('cancelModal').addEventListener('click',()=>$('modal').classList.remove('show'));
$('taskForm').addEventListener('submit',e=>{e.preventDefault();const t={id:editing||'t'+Date.now(),name:$('taskName').value.trim(),start:$('taskStart').value,end:$('taskEnd').value,category:$('taskCategory').value};if(t.end<=t.start){toast('Giờ kết thúc phải sau giờ bắt đầu.');return}if(editing)data.tasks=data.tasks.map(x=>x.id===editing?t:x);else data.tasks.push(t);save();$('modal').classList.remove('show');render();toast('Đã lưu hoạt động!')});
$('deleteTask').addEventListener('click',()=>{data.tasks=data.tasks.filter(t=>t.id!==editing);Object.keys(data.done).forEach(k=>data.done[k]=data.done[k].filter(id=>id!==editing));save();$('modal').classList.remove('show');render();toast('Đã xóa hoạt động.')});
document.addEventListener('change',e=>{if(e.target.matches('[data-check]')){const id=e.target.dataset.check,ds=doneSet();if(e.target.checked)ds.add(id);else ds.delete(id);data.done[dateKey()]=[...ds];save();renderTasks();renderStats()}if(e.target.matches('[data-philo]')){data.philoDone[e.target.dataset.philo]=e.target.checked;save()}});
document.addEventListener('click',e=>{const edit=e.target.closest('[data-edit]');if(edit)editTask(edit.dataset.edit);const del=e.target.closest('[data-word-delete]');if(del){data.words=data.words.filter(w=>w.id!==del.dataset.wordDelete);save();renderWords();renderTasks();toast('Đã xóa từ vựng.')}});
$('wordForm').addEventListener('submit',e=>{e.preventDefault();data.words.push({id:'w'+Date.now(),hanzi:$('hanzi').value.trim(),pinyin:$('pinyin').value.trim(),meaning:$('meaning').value.trim(),book:$('wordBook').value,level:$('wordLevel').value.trim()});save();e.target.reset();renderWords();renderTasks();toast('Đã thêm từ vựng!')});$('wordSearch').addEventListener('input',renderWords);$('bookFilter').addEventListener('change',renderWords);
$('quiz').addEventListener('click',()=>{const book=$('bookFilter').value;const pool=data.words.filter(w=>book==='Tất cả giáo trình'||(w.book||'Chưa phân loại')===book);if(!pool.length){toast('Chưa có từ trong giáo trình được chọn.');return}const w=pool[Math.floor(Math.random()*pool.length)];$('quizBox').hidden=false;$('quizBox').innerHTML=`<div class="tiny muted">ÔN TẬP TỪ VỰNG · ${esc(w.book||'Chưa phân loại')}</div><div class="word-hanzi" style="font-size:30px;text-align:center;margin:18px">${esc(w.hanzi)}</div><div class="muted" style="text-align:center;margin-bottom:12px">Bạn nhớ pinyin và nghĩa của từ này không?</div><button class="btn soft" id="showAnswer" style="width:100%">Hiện đáp án</button><div id="answer" hidden style="text-align:center;margin-top:12px"><b>${esc(w.pinyin)}</b><div>${esc(w.meaning)}</div></div>`;$('showAnswer').addEventListener('click',()=>{$('answer').hidden=false;$('showAnswer').hidden=true})});
$('reminderBtn').addEventListener('click',async()=>{if(!('Notification'in window)){toast('Trình duyệt này chưa hỗ trợ thông báo.');return}try{const permission=await Notification.requestPermission();if(permission==='granted'){toast('Đã bật thông báo nhắc giờ khi ứng dụng đang mở.');$('reminderBtn').textContent='🔔 Đã bật'}else toast('Bạn chưa cấp quyền thông báo.')}catch{toast('Không thể bật thông báo trên trình duyệt này.')}});
function clock(){$('clock').textContent=new Date().toLocaleTimeString('vi-VN')}clock();setInterval(clock,1000);let alerted=new Set();function checkReminders(){const d=new Date(),time=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');sorted().filter(t=>t.start===time).forEach(t=>{const key=dateKey()+t.id;if(alerted.has(key))return;alerted.add(key);if('Notification'in window&&Notification.permission==='granted'){try{new Notification('Đến giờ học rồi! 🌱',{body:t.name+' · '+t.start+' – '+t.end})}catch{toast('⏰ Đến giờ: '+t.name)}}else toast('⏰ Đến giờ: '+t.name)})}setInterval(checkReminders,20000);
render();save();
})();
