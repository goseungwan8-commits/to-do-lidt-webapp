
// 할 일 데이터를 관리하는 객체 배열
let todos = [];

// 현재 선택된 필터
let currentFilter = "all";


// localStorage에서 데이터 불러오기
function loadTodos() {

  let savedTodos = localStorage.getItem("todos");

  if (savedTodos !== null) {

    try {

      let parsedTodos = JSON.parse(savedTodos);

      if (Array.isArray(parsedTodos)) {

        todos = parsedTodos.map(function (todo) {

          if (
            todo === null ||
            typeof todo !== "object" ||
            Array.isArray(todo) ||
            typeof todo.text !== "string" ||
            typeof todo.completed !== "boolean"
          ) {
            return null;
          }

          let priority = ["high", "normal", "low"].includes(todo.priority)
            ? todo.priority
            : "normal";

          return {
            text: todo.text,
            completed: todo.completed,
            priority: priority
          };

        }).filter(function (todo) {
          return todo !== null;
        });

      } else {

        todos = [];
      }

    } catch (error) {

      console.error("데이터 불러오기 오류:", error);

      todos = [];
    }

  } else {

    todos = [];
  }
}


// localStorage에 데이터 저장
function saveTodos() {

  localStorage.setItem("todos", JSON.stringify(todos));
}


// 우선순위 이름 반환
function getPriorityText(priority) {

  if (priority === "high") {
    return "높음";
  }

  if (priority === "normal") {
    return "보통";
  }

  return "낮음";
}


// 할 일 1개를 화면에 출력
function createTodoItem(todo, index) {

  let newItem = document.createElement("li");

  // 할 일 텍스트 생성
  let textSpan = document.createElement("span");

  textSpan.textContent = todo.text;
  textSpan.classList.add("todo-text");

  // 완료 상태 적용
  if (todo.completed) {
    textSpan.classList.add("completed");
  }

  // 완료 상태 변경 이벤트
  textSpan.addEventListener("click", function () {

    todos[index].completed = !todos[index].completed;

    saveTodos();

    renderTodos();
  });


  // 우선순위 표시 생성
  let prioritySpan = document.createElement("span");

  prioritySpan.textContent = getPriorityText(todo.priority);

  prioritySpan.classList.add("priority");
  prioritySpan.classList.add("priority-" + todo.priority);


  // 삭제 버튼 생성
  let deleteBtn = document.createElement("button");

  deleteBtn.textContent = "삭제";

  // 삭제 이벤트
  deleteBtn.addEventListener("click", function () {

    todos.splice(index, 1);

    saveTodos();

    renderTodos();
  });


  // li에 요소 추가
  newItem.append(textSpan, prioritySpan, deleteBtn);

  document.querySelector("#todoList").append(newItem);
}


// 할 일 추가 함수
function addTodo() {

  let input = document.querySelector("#todoInput");

  let text = input.value.trim();

  let priority = document.querySelector("#prioritySelect").value;

  // 빈 입력 확인
  if (text === "") {

    alert("할 일을 입력하세요.");

    return;
  }

  // 객체 배열에 새로운 할 일 추가
  todos.push({
    text: text,
    completed: false,
    priority: priority
  });

  // 데이터 저장
  saveTodos();

  // 화면 출력
  renderTodos();

  // 입력창 초기화
  input.value = "";
}


// 화면 출력 함수
function renderTodos() {

  let todoList = document.querySelector("#todoList");

  // 기존 화면 비우기
  todoList.innerHTML = "";

  // 필터 조건에 맞는 데이터 선택
  let filteredTodos = todos.filter(function (todo) {

    if (currentFilter === "active") {
      return todo.completed === false;
    }

    if (currentFilter === "completed") {
      return todo.completed === true;
    }

    return true;
  });

  // 필터링된 데이터 출력
  filteredTodos.forEach(function (todo) {

    let originalIndex = todos.indexOf(todo);

    createTodoItem(todo, originalIndex);
  });

  // 전체 개수 갱신
  updateCount();
}


// 전체 개수와 완료 개수 갱신
function updateCount() {

  let totalCount = todos.length;

  let completedCount = todos.filter(function (todo) {
    return todo.completed === true;
  }).length;

  let countText = document.querySelector("#todoCount");

  countText.textContent =
    "전체 " + totalCount + "개 / 완료 " + completedCount + "개";
}


// 필터 버튼 이벤트 연결
let filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(function (button) {

  button.addEventListener("click", function () {

    currentFilter = button.dataset.filter;

    // 기존 active 클래스 제거
    filterButtons.forEach(function (btn) {
      btn.classList.remove("active");
    });

    // 선택한 버튼에 active 클래스 추가
    button.classList.add("active");

    renderTodos();
  });
});


// 전체 초기화 함수
function resetTodos() {

  // 사용자에게 초기화 여부 확인
  let confirmReset = confirm("모든 할 일을 삭제하시겠습니까?");

  // 취소를 누르면 함수 종료
  if (!confirmReset) {
    return;
  }

  // JavaScript 객체 배열 초기화
  todos = [];

  // localStorage에서 todos 데이터 삭제
  localStorage.removeItem("todos");

  // 필터도 전체로 변경
  currentFilter = "all";

  filterButtons.forEach(function (button) {

    button.classList.remove("active");

    if (button.dataset.filter === "all") {
      button.classList.add("active");
    }
  });

  // 화면 다시 출력
  renderTodos();

  // 초기화 완료 메시지
  alert("모든 할 일이 초기화되었습니다.");
}


// 추가 버튼 이벤트 연결
document.querySelector("#addBtn").addEventListener("click", addTodo);


// 전체 초기화 버튼 이벤트 연결
document.querySelector("#resetBtn").addEventListener("click", resetTodos);


// 프로그램 시작

// 1. 저장된 데이터 불러오기
loadTodos();

// 2. 데이터 화면 출력
renderTodos();
