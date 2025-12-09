//  Parameters<Type>
function newUser1(username: string, password: string) {
  return { username, password };
}
type NewUserInput1 = Parameters<typeof newUser1>;
const newData1: NewUserInput1 = ['john', '123456'];
newUser1(...newData1);

function newUser2({
  username,
  password,
}: {
  username: string;
  password: string;
}) {
  return { username, password };
}
type NewUserInput2 = Parameters<typeof newUser2>[number];
const newData2: NewUserInput2 = { username: 'john', password: '123456' };
newUser2(newData2);

// ReturnType<Type>
type newUser3 = ReturnType<typeof newUser1>
async function newUser3(username: string, password: string) {
    return { username, password };
  }
type newUser4 = Awaited<ReturnType<typeof newUser3>>