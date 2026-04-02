document.addEventListener("DOMContentLoaded", () => {
  const currentUser = sessionStorage.getItem("currentUser");

  if (!currentUser) {
    window.location.href = "./login.html";
    return;
  }
});
//render du leu
let transactions = JSON.parse(localStorage.getItem("transactions")) || [
  { id: 1,  content: "tiền phòng - đóng tiền phòng tháng 3", amount: 2000000 },
  { id: 2, content: "tiền xăng xe - đổ xăng 21/3", amount: 100000 },
  { id: 3, content: "tiền ăn - trà sữa", amount: 30000 },
  { id: 4, content: "tiền ăn - bánh mì", amount: 30000 },
  { id: 5, content: "tiền ăn - tiền nhậu", amount: 1000000 },
];
const saveToLocal = () => {
  localStorage.setItem("transactions", JSON.stringify(transactions));
};

const listElement = document.querySelector(".transaction-list");

const format = (number) => {
  return number.toLocaleString("vi-VN") + " VND";
};

const renderTransactions = () => {
  let transactionHtml = "";

  transactions.forEach((element) => {
    transactionHtml += `
      <li>
        ${element.id}. ${element.content}: ${format(element.amount)}
        <span onclick="handleDelete(${element.id})" class="delete">
          Xoá
        </span>
      </li>
    `;
  });
  listElement.innerHTML = transactionHtml;
};
renderTransactions();
saveToLocal();

const btnLogout = document.getElementById("btnLogout");

if (btnLogout) {
  btnLogout.addEventListener("click", function (event) {
    event.preventDefault();

    Swal.fire({
      title: "Xác nhận đăng xuất",
      text: "Bạn có chắc chắn muốn đăng xuất không?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Đăng xuất",
      cancelButtonText: "Hủy",
    }).then((result) => {
      if (result.isConfirmed) {
        sessionStorage.removeItem("currentUser");

        Swal.fire({
          icon: "success",
          title: "Đã đăng xuất!",
          timer: 1500,
          showConfirmButton: false,
        }).then(() => {
          window.location.href = "./login.html";
        });
      }
    });
  });
}
const user = JSON.parse(sessionStorage.getItem("currentUser"));
document.querySelector(".right p").textContent = user.email;

[
  {
    month: "2025-10",
    budget: 5000000
  }
];
const monthInput = document.querySelector(".month input");
const budgetInput = document.querySelector(".nganSach input");
const saveBtn = document.querySelector(".save");

let monthlyBudgets = JSON.parse(localStorage.getItem("monthlyBudgets")) || [];

const saveMonthlyBudget = () => {
  const month = monthInput.value;
  const budget = budgetInput.value;

  // ❌ validate
  if (!month) {
    Swal.fire({
      icon: "warning",
      title: "Chưa chọn tháng!",
    });
    return;
  }

  if (!budget || Number(budget) <= 0) {
    Swal.fire({
      icon: "warning",
      title: "Chưa nhập số tiền hợp lệ!",
    });
    return;
  }

  // kiểm tra tháng đã tồn tại chưa
  const index = monthlyBudgets.findIndex(item => item.month === month);

  if (index !== -1) {
    // update
    monthlyBudgets[index].budget = Number(budget);
  } else {
    // thêm mới
    monthlyBudgets.push({
      month: month,
      budget: Number(budget)
    });
  }

  localStorage.setItem("monthlyBudgets", JSON.stringify(monthlyBudgets));

  Swal.fire({
    icon: "success",
    title: "Lưu ngân sách thành công!",
    timer: 1500,
    showConfirmButton: false
  });

  budgetInput.value = "";
};

saveBtn.addEventListener("click", saveMonthlyBudget);
monthInput.addEventListener("change", () => {
  const selectedMonth = monthInput.value;

  const found = monthlyBudgets.find(item => item.month === selectedMonth);

  if (found) {
    budgetInput.value = found.budget;
  } else {
    budgetInput.value = "";
  }
});
let monthlyCategories =
  JSON.parse(localStorage.getItem("monthlyCategories")) || [];

  const categoryNameInput = document.querySelectorAll(".manage_list")[0];
const categoryBudgetInput = document.querySelectorAll(".manage_list")[1];
const addBtn = document.querySelector(".add");
const listData = document.querySelector(".listData");

const getSelectedMonth = () => {
  return document.querySelector(".month input").value;
};

const saveMonthlyCategories = () => {
  localStorage.setItem(
    "monthlyCategories",
    JSON.stringify(monthlyCategories)
  );
};

const handleAddCategory = () => {
  const name = categoryNameInput.value.trim();
  const budget = Number(categoryBudgetInput.value);
  const month = getSelectedMonth();

  // validate
  if (!month) {
    Swal.fire("Chưa chọn tháng!");
    return;
  }

  if (!name) {
    Swal.fire("Chưa nhập tên danh mục!");
    return;
  }

  if (!budget || budget <= 0) {
    Swal.fire("Tiền không hợp lệ!");
    return;
  }

  // tìm tháng
  let monthData = monthlyCategories.find(m => m.month === month);

  if (!monthData) {
    monthData = {
      id: Date.now(),
      month: month,
      categories: []
    };
    monthlyCategories.push(monthData);
  }

  // tạo id danh mục
  const newId = monthData.categories.length
    ? Math.max(...monthData.categories.map(c => c.id)) + 1
    : 1;

  monthData.categories.push({
    id: newId,
    name: name,
    budget: budget
  });

  saveMonthlyCategories();
  renderCategories();

  // reset input
  categoryNameInput.value = "";
  categoryBudgetInput.value = "";
};

addBtn.addEventListener("click", handleAddCategory);
const formatMoney = (num) => num.toLocaleString("vi-VN") + " VND";

const renderCategories = () => {
  const month = getSelectedMonth();
  const monthData = monthlyCategories.find(m => m.month === month);

  if (!monthData || monthData.categories.length === 0) {
    listData.innerHTML = "<p>Chưa có danh mục</p>";
    return;
  }

  let html = "";

  monthData.categories.forEach(c => {
    html += `
      <div class="data">
        <p>${c.name} - Giới hạn: ${formatMoney(c.budget)}</p>
        <div>
          <button onclick="handleEdit(${c.id})">Sửa</button>
          <button onclick="handleDeleteCategory(${c.id})">Xóa</button>
        </div>
      </div>
    `;
  });

  listData.innerHTML = html;
};

document.querySelector(".month input").addEventListener("change", () => {
  renderCategories();
});

const handleDeleteCategory = (id) => {
  const month = getSelectedMonth();
  const monthData = monthlyCategories.find(m => m.month === month);

  if (!monthData) return;

  monthData.categories = monthData.categories.filter(c => c.id !== id);

  saveMonthlyCategories();
  renderCategories();
};