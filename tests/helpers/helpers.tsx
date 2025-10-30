
export const generateRandomEmail = () => {
  return `${Math.random() + '@gmail.com'}`
}

export const apiUrl = '/api'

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
  | "India"
  | "United States"
  | "Canada"
  | "Australia"
  | 'Israel'
  | "New Zealand"
  | "Singapore"

export type AddressInformationType = {
  firstname: string
  lastname: string
  company: string
  address: string
  address2: string
  country: Country
  state: string
  city: string
  zipcode: string
  mobilenum: string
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

export const apiList = {
  getProductList: 'api/productsList',
  getBrandList: 'api/brandsList',
  searchProduct: 'api/searchProduct',
  //login
  login: 'api/verifyLogin',
  //register
  register: 'api/createAccount',
  updateAccount: 'api/updateAccount'
}

export interface ProductInterface {
  id: string,
  name: string,
  price: string
  brand: string,
  category: {
    usertype: {
      usertype: string
    },
    category: string
  }
}
export interface BrandsInterface {
  id: number,
  brand: string
}