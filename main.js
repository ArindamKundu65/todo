const text = document.querySelector("#input");
const output = document.querySelector("#output");
const addBtn = document.querySelector("#submit");

const arr = [];

// Check for empty or duplicate tasks
function check(val, arr) {
    if (val === '') return false;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i].content === val) {
            alert("Already exist");
            text.value = '';
            return false;
        }
    }
    return true;
}

// Display tasks with buttons on the right, horizontal scroll, and Font Awesome icons
function display(array) {
    output.innerHTML = "";
    for (let i = 0; i < array.length; i++) {

        const div = document.createElement('div');
        div.setAttribute("class", array[i].completed ? 'line' : '');
        div.style.display = "flex";
        div.style.justifyContent = "space-between";
        div.style.alignItems = "center";

        // Task text in a scrollable span
        const span = document.createElement('span');
        span.textContent = array[i].content;
        span.style.flex = "1";
        span.style.overflowX = "auto";
        span.style.whiteSpace = "nowrap";
        span.style.marginRight = "10px";

        // Done button with tick icon
        const doneBtn = document.createElement('button');    
        doneBtn.className = 'doneBtn';
        doneBtn.setAttribute("onclick", `doneTask('${i}')`);
        doneBtn.innerHTML = `<i class="fas fa-check"></i>`; // Font Awesome tick

        // Delete button with cross icon
        const delBtn = document.createElement('button');    
        delBtn.className = 'delBtn';
        delBtn.setAttribute("onclick", `delTask('${i}')`);
        delBtn.innerHTML = `<i class="fas fa-times"></i>`; // Font Awesome cross

        // Append elements
        div.appendChild(span);
        div.appendChild(doneBtn);
        div.appendChild(delBtn);

        output.appendChild(div);
    }
}

// Add new task
function addItem() {
    const inputVal = text.value.trim();
    if (check(inputVal, arr)) {
        arr.push({ content: inputVal, completed: false });
    }
    text.value = '';
    display(arr);
}

// Delete task
function delTask(i) {
    arr.splice(i, 1);
    display(arr);
}

// Mark task as done/undone
function doneTask(i) {
    arr[i].completed = !arr[i].completed;
    display(arr);
}

// Event listeners
addBtn.addEventListener('click', addItem);

text.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') addItem();
});

// Initially show tasks (empty at first)
display(arr);
