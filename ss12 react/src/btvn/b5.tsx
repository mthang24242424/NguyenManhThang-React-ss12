type User = {
  firstName: string;
  lastName: string;
};

const formatName = (user: User): string => {
  return `${user.firstName} ${user.lastName}`;
};

const FormatName = () => {
  const user: User = {
    firstName: "Nguyễn Văn",
    lastName: "Nam",
  };

  return (
    <>
      <h2>Họ và tên: {formatName(user)}</h2>
    </>
  );
};

export default FormatName;
