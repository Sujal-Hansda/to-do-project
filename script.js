const main= document.querySelector("main")
const inp = document.querySelector("input");
const updateInp = document.querySelector("#updateInput");
const button = document.querySelector("button");
const task = document.querySelector(".tasks");
const category = document.querySelector("#category")
const updateCategory = document.querySelector("#updateCategory")
const cancel = document.querySelector(".cancel");
const submit = document.querySelector(".submit");
const search = document.querySelector("#search");
const pending = document.querySelector(".pen");
const all = document.querySelector(".all");
const com= document.querySelector(".com");
const s1= document.querySelector("#s1");
const s2= document.querySelector("#s2");
const s3= document.querySelector("#s3");
const grp1= document.querySelector(".grp1");
const grp2= document.querySelector(".grp2");
const grp3= document.querySelector(".grp3");
const ball= document.querySelector(".ball");


let updateIndex = null;

const formDiv = document.querySelector(".formDiv")
const updateCard = document.querySelector(".upd-card");

const taskArr = JSON.parse(localStorage.getItem("tasks")) || [];

const ui  = (arr)=>
{
  task.innerHTML="";
  arr.forEach((elem,index)=>
  {
    task.innerHTML+=`
                  <div class="task-manager">
              <div>
                <h3 style="text-decoration:${elem.completed ? 'line-through':'none'}">
                ${elem.taskName}</h3>
                <p class="data-category">${elem.taskCategory}</p>
                </div>
      <div class="btns">
        <button onclick="completeTask('${index}')" class="complete">
        ${elem.completed?"Undo":"Complete"}
        </button>
        <button onclick="updateTask('${elem.taskName}')" class="update">Update</button>
        <button onclick="deleteTask('${index}')" class="delete">Delete</button>
      </div>
      </div>
      `;
    
  })
}
ui(taskArr);

button.addEventListener("click",(e)=>
{
      e.preventDefault();
  if (inp.value.trim()==="" || category.value.trim()==="")
  {
    return
  }
  let taskName=inp.value;    
  let taskCategory=category.value;    
  let obj = {
    taskName,
    taskCategory,
      completed:false
  }
  taskArr.push(obj);
  localStorage.setItem('tasks',JSON.stringify(taskArr));
  ui(taskArr);
  inp.value="";
  category.value="";

    console.log(taskArr);

})

const updateTask = (name)=>
  {
    updateCard.style.display = "flex";

    let task = taskArr.find((elem)=>elem.taskName === name );
    updateIndex = taskArr.findIndex((elem)=>elem.taskName === name );
  
      updateInp.value = task.taskName;
      updateCategory.value = task.taskCategory;
      localStorage.setItem('tasks',JSON.stringify(taskArr));

  }

  cancel.addEventListener("click",()=>
  {
    updateInp.value = "";
    updateCategory.value = "";


    updateCard.style.display = "none";
  })
  submit.addEventListener("click",()=>
  {

    taskArr[updateIndex].taskName = updateInp.value;
    taskArr[updateIndex].taskCategory = updateCategory.value;

    ui(taskArr);
    updateCard.style.display = "none";
    updateCounts();
    
  })

  const deleteTask=(index)=>
{
  taskArr.splice(index,1);
  
   localStorage.setItem('tasks',JSON.stringify(taskArr));
  ui(taskArr);
  updateCounts();
}
const completeTask = (index)=>
  {
    taskArr[index].completed =  !taskArr[index].completed;
    localStorage.setItem('tasks',JSON.stringify(taskArr));
    ui(taskArr);
    updateCounts();
  } 

  search.addEventListener("input",()=>
  {
    let searchValue= search.value;
    
      let filteredTasks = taskArr.filter((elem)=>
  {
      return elem.taskName
             .toLowerCase()
             .includes(searchValue.toLowerCase());
  });
  ui(filteredTasks);
  
  })


pending.addEventListener("click",()=>
{
  resetButtons();
  pending.style.backgroundColor="green";
  let filteredTasks = taskArr.filter((elem)=>
  {
    return elem.completed === false;
  })
 ui(filteredTasks);
})
all.addEventListener("click",()=>
{
  resetButtons();
  all.style.backgroundColor="green";
  ui(taskArr);
})
com.addEventListener("click",()=>
{
  resetButtons();
  com.style.backgroundColor="green";
  let filteredTasks = taskArr.filter((elem)=>
  {
    return elem.completed === true;
  })
  ui(filteredTasks);
})


const updateCounts=()=>
{
  s1.textContent=taskArr.length;


  s2.textContent=
  taskArr.filter((elem)=>elem.completed).length;

  s3.textContent=
  taskArr.filter((elem)=>!elem.completed).length;
}
const resetButtons=()=>
{
  pending.style.backgroundColor="";
  com.style.backgroundColor="";
  all.style.backgroundColor="";
}
 grp1.addEventListener("click",()=>
{
  let notCompletedTask = taskArr.filter((elem)=>
  {
    return !elem.completed;
  })
taskArr.length = 0;
taskArr.push(...notCompletedTask);

localStorage.setItem("tasks", JSON.stringify(taskArr));
ui(taskArr);
updateCounts();
})

grp2.addEventListener("click",()=>
{
      taskArr.length = 0;

    localStorage.setItem("tasks", JSON.stringify(taskArr));

    ui(taskArr);
    updateCounts();
})

let isDark = true;

grp3.addEventListener("click", () => {

    isDark = !isDark;

    if(isDark)
    {
        document.body.classList.add("dark");
        ball.style.transform = "translateX(20px)";
    }
    else
    {
        document.body.classList.remove("dark");
        ball.style.transform = "translateX(0)";
    }

});