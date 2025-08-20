type User = {
  firstName: string;
  lastName: string;
};

function formatName(user: User): string {
  return `${user.firstName} ${user.lastName}`;
}

export default function Bai5() {
  const user: User = {
    firstName: "Nguyễn Phạm Vĩnh",
    lastName: "Thành",
  };

  return (
    <div>
      <h2>Họ và tên:</h2>
      <p>{formatName(user)}</p>
    </div>
  );
}


