// 할 일 1줄(li)을 만들어 목록에 추가하는 함수
function createTodoItem(text) {
  let newItem = document.createElement("li");

  // 할 일 텍스트 요소 생성 및 완료 토글 이벤트 연결
  let textSpan = document.createElement("span");
  textSpan.textContent = text;
  textSpan.classList.add("todo-text");
  textSpan.addEventListener("click", function () {
    textSpan.classList.toggle("completed");
    updateCount();
  });

  // 삭제 버튼 생성 및 삭제 이벤트 연결
  let deleteBtn = document.createElement("button");
  deleteBtn.textContent = "삭제";
  deleteBtn.addEventListener("click", function () {
    newItem.remove();
    updateCount();
  });

  // li 안에 텍스트와 삭제 버튼 순서대로 넣기
  newItem.append(textSpan, deleteBtn);

  // 목록(ul)에 추가
  document.querySelector("#todoList").append(newItem);
}

function addTodo() {
  // 1. 입력값 가져오기
  let input = document.querySelector("#todoInput");
  let text = input.value.trim();

  // 2. 빈 입력 확인
  if (text === "") {
    alert("할 일을 입력하세요.");
    return;
  }

  // 3. 새로운 할 일 항목 추가
  createTodoItem(text);

  // 4. 개수 갱신
  updateCount();

  // 5. 입력창 초기화
  input.value = "";
}

// 전체 할 일 개수와 완료된 할 일 개수를 갱신하는 함수
function updateCount() {
  let allItems = document.querySelectorAll("#todoList li");
  let completedItems = document.querySelectorAll("#todoList .completed");

  let totalCount = allItems.length;
  let completedCount = completedItems.length;

  let countText = document.querySelector("#todoCount");
  countText.textContent = "전체 " + totalCount + "개 / 완료 " + completedCount + "개";
}

// 초기 기본 할 일 추가 및 개수 표시
createTodoItem("JavaScript 공부하기");
createTodoItem("과제 제출하기");
updateCount();