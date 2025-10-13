
export const generateRandomEmail = () => {
  return `${Math.random() + '@gmail.com'}`
}

export type Month =
  | "January"
  | "February"
  | "March"
  | "April"
  | "May"
  | "June"
  | "July"
  | "August"
  | "September"
  | "October"
  | "November"
  | "December";
  export type Country = 
  |"India" 
  |"United States"
  |"Canada"
  |"Australia"
  |'Israel'
  |"New Zealand"
  |"Singapore"

export type AddressInformationType = {
  firstname : string
  lastname : string
  company : string
  address : string
  address2 : string
  country : Country
  state : string
  city : string
  zipcode : string
  mobilenum : string
}
export type AccountInformationType = {
  title: number; // nth type
  name: string
  password: string
  day: string,
  month: Month,
  year: string
  //newsLetter and offer true to click the button 
  newsLetter: boolean
  offer: boolean
}