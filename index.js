const divisions = document.querySelectorAll(".division")

divisions.forEach((ele, i) => {

    const addButton = ele.querySelector(".add-btn")
    const taskInput = ele.querySelector(".task-input")
    const list = ele.querySelector("ul")
    let tasks = JSON.parse(localStorage.getItem(`list${i}`))||[]
    
    function addTaskElements(tasks){
      list.innerHTML = "";
      tasks.forEach((task, j) => {
        const li = document.createElement("li");
        li.className = "task";
        li.innerHTML = `<label><input type="checkbox" value="${j}">${task}</label><span>x</span>`;
        list.appendChild(li);
      });
    }

    addTaskElements(tasks)

    addButton.addEventListener("click", ()=>{

        const newTask = taskInput.value.trim()
        
        if(newTask&&!tasks.includes(newTask)){
            taskInput.value=""
            tasks=[...tasks, newTask]
            localStorage.setItem(`list${i}`, JSON.stringify(tasks))
            addTaskElements(tasks)
        }
    })

    
    list.addEventListener("click", (e) => {
      const target = e.target;
    
      if (target.matches("span")|| target.matches("label")|| target.matches("input[type='checkbox']")) {
        const li = target.closest("li");
        const index = Number(li.querySelector("input").value);
        tasks.splice(index, 1);
        localStorage.setItem(`list${i}`, JSON.stringify(tasks));
        addTaskElements(tasks);
        return;
      }
      
    });
    
   
});
