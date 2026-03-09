let subjects = [];
let undoStack = new Stack();

/* PRIORITY FUNCTION */

function calculatePriority(hours,time){

let weight =
time === "Morning" ? 3 :
time === "Afternoon" ? 2 : 1;

return hours * weight;

}

/* ADD SUBJECT */

function addSubject(){

let name = document.getElementById("subjName").value;
let hours = parseInt(document.getElementById("subjHours").value);
let time = document.getElementById("subjTime").value;

if(!name || hours <= 0){

alert("Please enter valid details");
return;

}

undoStack.push([...subjects]);

subjects.push({

name:name,
hours:hours,
time:time,
priority:calculatePriority(hours,time)

});

updateSubjects();

/* clear inputs */

document.getElementById("subjName").value="";
document.getElementById("subjHours").value="";

}

/* UPDATE SUBJECT LIST */

function updateSubjects(){

let list = document.getElementById("subjectList");

list.innerHTML = "";

subjects.forEach((s,i)=>{

list.innerHTML += `

<div class="subject">

${s.name} (${s.hours}h)

<button onclick="deleteSubject(${i})">Remove</button>

</div>

`;

});

}

/* DELETE SUBJECT */

function deleteSubject(i){

undoStack.push([...subjects]);

subjects.splice(i,1);

updateSubjects();

}

/* UNDO */

function undoLast(){

if(undoStack.isEmpty()){

alert("Nothing to undo");

return;

}

subjects = undoStack.pop();

updateSubjects();

}

/* GENERATE TIMETABLE */

function generateTimetable(){

if(subjects.length === 0){

alert("Add subjects first");
return;

}

let heap = new MaxHeap();

subjects.forEach(s => heap.insert({...s}));

let days = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

let timetable = {};

days.forEach(d => timetable[d] = []);

let dayIndex = 0;

while(!heap.isEmpty()){

let subject = heap.extractMax();

while(subject.hours > 0){

timetable[days[dayIndex]].push(subject.name);

subject.hours--;

dayIndex = (dayIndex + 1) % 6;

}

}

displayTimetable(timetable);

}

/* DISPLAY TIMETABLE */

function displayTimetable(timetable){

let html = `

<h3>Weekly Timetable</h3>

<table>

<tr>
<th>Day</th>
<th>Subjects</th>
</tr>

`;

for(let day in timetable){

html += `

<tr>

<td>${day}</td>

<td>${timetable[day].join(", ") || "Break"}</td>

</tr>

`;

}

html += `</table>`;

document.getElementById("timetableOutput").innerHTML = html;

}

/* CLEAR */

function clearTimetable(){

subjects = [];

document.getElementById("subjectList").innerHTML = "";

document.getElementById("timetableOutput").innerHTML = "";

}

/* LOGOUT */

function logoutUser(){

window.location.href = "login.html";

}