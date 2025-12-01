const getAge = (date) => {
  const dateData = {
    year: Number(date.split('-')[0]),
    month: Number(date.split('-')[1]),
    day: Number(date.split('-')[2])
  }

  const actualData = new Date()
  let age = 0
  if (dateData.month > actualData.getMonth() + 1) {
    age = actualData.getFullYear() - dateData.year - 1
  }
  else if (dateData.day > actualData.getDate()) {
    age = actualData.getFullYear() - dateData.year - 1
  }
  else {
    age = actualData.getFullYear() - dateData.year
  }

  return age

}

console.log(getAge('2007-03-30'))
