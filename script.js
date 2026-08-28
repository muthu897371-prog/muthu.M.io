let step=1, answers={}, completed=0;
const questions=[
 {title:"How active are you usually?",name:"activity",opts:["Very active","Moderately active","Mostly sedentary"]},
 {title:"Do you experience difficulty with movement or stiffness?",name:"movement",opts:["Rarely","Sometimes","Often"]},
 {title:"Have you had a previous knee or joint injury?",name:"injury",opts:["No","Yes","Not sure"]}
];
function renderQuestion(){
 const q=questions[step-1];
 document.getElementById("stepLabel").textContent=`Step ${step} of ${questions.length}`;
 document.getElementById("bar").style.width=(step/questions.length*100)+"%";
 document.getElementById("question").innerHTML=`<h3>${q.title}</h3>`+q.opts.map((x,i)=>`<label><input type="radio" name="${q.name}" value="${i}" ${answers[q.name]==i?"checked":""}> ${x}</label>`).join("");
 document.getElementById("backBtn").style.display=step>1?"block":"none";
}
function nextStep(){
 const q=questions[step-1], selected=document.querySelector(`input[name="${q.name}"]:checked`);
 if(!selected){alert("Please select an option.");return}
 answers[q.name]=Number(selected.value);
 if(step<questions.length){step++;renderQuestion()}else{showResults()}
}
function previousStep(){if(step>1){step--;renderQuestion()}}
function showResults(){
 let score=25+(answers.activity||0)*8+(answers.movement||0)*14+(answers.injury||0)*10;
 score=Math.min(89,score);
 let category=score<34?"LOW":score<67?"MODERATE":"HIGHER";
 document.getElementById("score").textContent=score;
 document.getElementById("riskText").textContent=category;
 document.getElementById("results").classList.remove("hidden");
 document.getElementById("results").scrollIntoView({behavior:"smooth"});
}
function startAssessment(){document.getElementById("assessment").scrollIntoView({behavior:"smooth"});renderQuestion()}
function complete(btn){
 if(btn.classList.contains("done"))return;
 btn.classList.add("done");btn.textContent="✓ Completed";completed++;
 document.getElementById("completed").textContent=`${completed}/4`;
}
renderQuestion();
