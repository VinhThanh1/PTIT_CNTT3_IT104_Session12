

export default function Bai3() {
  // Tạo đối tượng user
  const user = {
    fullName: "Nguyễn Phạm Vĩnh Thành",
    gender: "Nam",
    dob: "27/08/2006",
    email: "thanh@gmail.com",
    address: "Hà Đông, Hà Nội",
  };

  return (
    <div>
      <h2>Thông tin cá nhân</h2>
      <ul>
        <li>Họ và tên: <strong>{user.fullName}</strong></li>
        <li>Giới tính: <strong>{user.gender}</strong></li>
        <li>Ngày sinh: <strong>{user.dob}</strong></li>
        <li>Email: <strong>{user.email}</strong></li>
        <li>Địa chỉ: <strong>{user.address}</strong></li>
      </ul>
    </div>
  );
}

