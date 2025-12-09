// Enum
enum Month {
  Jan,
  Feb,
  Mar,
  April,
  May,
  Jun,
  Jul,
  Aug,
  Sep,
  Oct,
  Nov,

  Dec,
}
// the enum name is Month and constant values are Jan, Fec, Mar

function isItSummer(month: Month) {
  let isSummer: boolean;
  switch (month) {
    case Month.Jun:
    case Month.Jul:
    case Month.Aug:
      isSummer = true;
      break;
    default:
      isSummer = false;
      break;
  }
  return isSummer;
}

console.log('is it summer', isItSummer(Month.Jun));

// we can pass number instead of enum to the function
console.log('is it summer', isItSummer(6));

// when to use Enum
// have asmall set of closely related fixed values
//  and thses values are known at compile tim

//  we can use enum for approval status
enum ApprovalStatus {
  draft,
  submitted,
  approved,
  rejected,
}
const request = {
  id: 1,
  status: ApprovalStatus.approved,
  description: 'Please approve request',
};
if (request.status === ApprovalStatus.approved) {
  console.log('approved successfully');
}
