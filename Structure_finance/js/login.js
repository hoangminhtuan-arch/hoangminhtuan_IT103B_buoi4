const currentUserString = sessionStorage.getItem("currentUser");

if (currentUserString) {
  window.location.replace("index.html");
}
localStorage.setItem(
  "users",
  JSON.stringify([
    {
      id: 1,
      fullname: "Nguyen Van A",
      email: "nguyenvana@gmail.com",
      password: "123456",
      phone: "0987654321",
      gender: true,
      status: true,
    },
    {
      id: 2,
      fullname: "Pham Thi B",
      email: "phamthib@gmail.com",
      password: "123456",
      phone: "0987654321",
      gender: false,
      status: true,
    },
  ]),
);
document.addEventListener("DOMContentLoaded", () => {
  const inputs = document.querySelectorAll(".sign_up");
  const usernameInput = inputs[0];
  const passwordInput = inputs[1];
  const loginButton = document.querySelector(".dangNhap");

  loginButton.addEventListener("click", (e) => {
    e.preventDefault();

    const emailOrUsername = usernameInput.value.trim();
    const password = passwordInput.value;

    if (!emailOrUsername) {
      Swal.fire({
        icon: "error",
        title: "Lỗi",
        text: "Email/Tên đăng nhập không được để trống",
      });
      return;
    }
    if (!password) {
      Swal.fire({
        icon: "error",
        title: "Lỗi",
        text: "Mật khẩu không được để trống",
      });
      return;
    }
    //
    const usersJSON = localStorage.getItem("users");
    const users = usersJSON ? JSON.parse(usersJSON) : [];

    const user = users.find(
      (u) =>
        u.email.toLowerCase() === emailOrUsername.toLowerCase() &&
        u.password === password,
    );

    if (!user) {
      Swal.fire({
        icon: "error",
        title: "Lỗi",
        text: "Email hoặc Mật khẩu không đúng",
      });
      return;
    }

    sessionStorage.setItem(
      "currentUser",
      JSON.stringify({ email: user.email }),
    );

    Swal.fire({
      icon: "success",
      title: "Đăng nhập",
      text: "Đăng nhập thành công",
      timer: 1200,
      showConfirmButton: false,
    });
    window.location.href = "./index.html";
  });
});
const passwordInput = document.querySelector('input[type="password"]');
const eyeIcon = document.querySelector(".eye");
eyeIcon.addEventListener("click", () => {
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    eyeIcon.src="../assets/icon/eyes_off.png" 
  } else {
    passwordInput.type = "password";
    eyeIcon.src = "../assets/icon/eye.png";
  }
});
