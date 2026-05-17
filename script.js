const taskList = document.getElementById("taskList");
const searchBox = document.getElementById("searchBox");
const categoryFilter = document.getElementById("categoryFilter");
const taskTitle = document.getElementById("taskTitle");
const taskPrompt = document.getElementById("taskPrompt");
const categoryTag = document.getElementById("categoryTag");
const hintBox = document.getElementById("hintBox");
const solutionBox = document.getElementById("solutionBox");
const solutionCode = solutionBox.querySelector("code");
const codeEditor = document.getElementById("codeEditor");
const savedStatus = document.getElementById("savedStatus");
const checkOutput = document.getElementById("checkOutput");
const modalOverlay = document.getElementById("modalOverlay");

const defaultTasksSafe = typeof DEFAULT_TASKS !== "undefined" ? DEFAULT_TASKS : [];
let userTasks = JSON.parse(localStorage.getItem("userTasks") || "[]");
let tasks = [...defaultTasksSafe, ...userTasks];

if (tasks.length === 0) {
  tasks = [{
    id: 1,
    title: "Sample task",
    category: "Custom",
    prompt: "Bấm + Thêm task mới để tạo bài mới.",
    hint: "Task mới sẽ lưu trong browser.",
    solution: ""
  }];
}

let currentTask = tasks[0];

function keyFor(task){ return "code_task_" + task.id + "_" + task.title; }
function saveUserTasks(){ localStorage.setItem("userTasks", JSON.stringify(userTasks)); }

function initCategories(){
  categoryFilter.innerHTML = '<option value="all">Tất cả category</option>';
  [...new Set(tasks.map(t=>t.category || "Custom"))].sort().forEach(cat=>{
    const op=document.createElement("option");
    op.value=cat;
    op.textContent=cat;
    categoryFilter.appendChild(op);
  });
}

function filteredTasks(){
  const q=searchBox.value.toLowerCase().trim();
  const cat=categoryFilter.value;
  return tasks.filter(t=>{
    const text=((t.title||"")+" "+(t.prompt||"")+" "+(t.category||"")).toLowerCase();
    return text.includes(q) && (cat==="all" || t.category===cat);
  });
}

function renderList(){
  taskList.innerHTML="";
  const list=filteredTasks();
  list.forEach(t=>{
    const div=document.createElement("div");
    div.className="task-item"+(t.id===currentTask.id && t.title===currentTask.title ? " active":"");
    div.innerHTML=`<strong>${t.id}. ${t.title}</strong><span>${t.category || "Custom"}</span>`;
    div.onclick=()=>selectTask(t);
    taskList.appendChild(div);
  });
  if(!list.length) taskList.innerHTML="<p>Không tìm thấy task.</p>";
}

function selectTask(t){
  currentTask=t;
  taskTitle.textContent=(t.id || "")+". "+(t.title || "Untitled");
  taskPrompt.textContent=t.prompt || "";
  categoryTag.textContent=t.category || "Custom";
  hintBox.textContent=t.hint || "Chưa có hint.";
  solutionCode.textContent=t.solution || "";
  hintBox.classList.add("hidden");
  solutionBox.classList.add("hidden");
  codeEditor.value=localStorage.getItem(keyFor(t)) || "";
  checkOutput.textContent="Check nhanh sẽ hiện ở đây.";
  savedStatus.textContent=codeEditor.value ? "Loaded saved code" : "No saved code yet";
  renderList();
}

function saveCode(){
  localStorage.setItem(keyFor(currentTask), codeEditor.value);
  savedStatus.textContent="Saved";
}

function checkCode(){
  const code=codeEditor.value.trim();
  const sol=currentTask.solution || "";
  let msgs=[];
  let score=0;

  if(!code){
    checkOutput.innerHTML='<span class="bad">Chưa có code để check.</span>';
    return;
  }

  const openBr=(code.match(/\{/g)||[]).length;
  const closeBr=(code.match(/\}/g)||[]).length;
  if(openBr !== closeBr) msgs.push("Có thể thiếu/dư dấu ngoặc { }.");
  else { msgs.push("Dấu ngoặc { } có vẻ cân."); score++; }

  if(code.includes("return")) { msgs.push("Có return."); score++; }
  else msgs.push("Không thấy return, kiểm tra nếu hàm cần trả giá trị.");

  const nameMatch = sol.match(/(?:int|void|bool|long int|long|string|int\*\*|int\*)\s+([A-Za-z_]\w*)\s*\(/);
  if(nameMatch){
    const fname=nameMatch[1];
    if(code.includes(fname+"(")){ msgs.push("Tên hàm khớp: "+fname+"."); score++; }
    else msgs.push("Tên hàm có thể chưa khớp với đề: cần "+fname+".");
  } else {
    msgs.push("Không có solution mẫu nên bỏ qua check tên hàm.");
    score++;
  }

  if(code.includes("#include")) msgs.push("Có #include: ok nếu đang test full file; khi nộp hàm riêng thường không cần.");

  msgs.push("");
  msgs.push("Đây là check nhanh offline, không compile C++ thật trong browser.");
  msgs.push("Muốn check logic/testcase chuẩn thì gửi code trong chat.");

  checkOutput.innerHTML = `<span class="${score>=2?'ok':'bad'}">Kết quả check nhanh: ${score}/3</span>\n` + msgs.join("\n");
}

function openModal(){
  modalOverlay.classList.remove("hidden");
  document.getElementById("newTitle").focus();
}
function closeModal(){
  modalOverlay.classList.add("hidden");
}
function clearForm(){
  ["newTitle","newCategory","newPrompt","newHint","newSolution"].forEach(id=>document.getElementById(id).value="");
}
function addTask(){
  const title=document.getElementById("newTitle").value.trim();
  const category=document.getElementById("newCategory").value.trim() || "Custom";
  const prompt=document.getElementById("newPrompt").value.trim();
  const hint=document.getElementById("newHint").value.trim();
  const solution=document.getElementById("newSolution").value.trim();

  if(!title || !prompt){
    alert("Cần ít nhất Tên task và Đề bài nha.");
    return;
  }

  const maxId = Math.max(...tasks.map(t => Number(t.id) || 0), 1000);
  const newTask={id:maxId+1,title,category,prompt,hint,solution};
  userTasks.push(newTask);
  saveUserTasks();
  tasks=[...defaultTasksSafe,...userTasks];
  initCategories();
  clearForm();
  closeModal();
  selectTask(newTask);
}

document.getElementById("newTaskBtn").addEventListener("click", openModal);
document.getElementById("closeModalBtn").addEventListener("click", closeModal);
document.getElementById("clearFormBtn").addEventListener("click", clearForm);
document.getElementById("addTaskBtn").addEventListener("click", addTask);
modalOverlay.addEventListener("click", (e)=>{ if(e.target === modalOverlay) closeModal(); });

document.getElementById("hintBtn").onclick=()=>hintBox.classList.toggle("hidden");
document.getElementById("solutionBtn").onclick=()=>solutionBox.classList.toggle("hidden");
document.getElementById("copyBtn").onclick=async()=>navigator.clipboard.writeText(currentTask.solution || "");
document.getElementById("copyYourCodeBtn").onclick=async()=>navigator.clipboard.writeText(codeEditor.value);
document.getElementById("saveCodeBtn").onclick=saveCode;
document.getElementById("checkBtn").onclick=checkCode;
document.getElementById("resetBtn").onclick=()=>{
  codeEditor.value="";
  localStorage.removeItem(keyFor(currentTask));
  savedStatus.textContent="Reset";
};
document.getElementById("randomBtn").onclick=()=>{
  const list=filteredTasks();
  const pool=list.length?list:tasks;
  selectTask(pool[Math.floor(Math.random()*pool.length)]);
};
document.getElementById("exportBtn").onclick=()=>{
  const data={userTasks, savedCode:{}};
  tasks.forEach(t=>data.savedCode[keyFor(t)]=localStorage.getItem(keyFor(t)) || "");
  const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});
  const a=document.createElement("a");
  a.href=URL.createObjectURL(blob);
  a.download="cpp_practice_progress.json";
  a.click();
};

let timer=null;
codeEditor.addEventListener("input",()=>{
  savedStatus.textContent="Typing...";
  clearTimeout(timer);
  timer=setTimeout(saveCode,500);
});
searchBox.oninput=renderList;
categoryFilter.onchange=renderList;

initCategories();
selectTask(currentTask);
document.getElementById("newTaskBtn").onclick = function () {
    document.getElementById("modalOverlay").classList.remove("hidden");
};

document.getElementById("closeModalBtn").onclick = function () {
    document.getElementById("modalOverlay").classList.add("hidden");
};