export const Username = (value : String) => {
 if(value.length< 4) {
    return false
 }
 else if(value.length > 4 ) {
    return true
 }
}
export const passwordtest = (password : string) =>{
     const hasUppercase = /[A-Z]/;
    const hasLowercase = /[a-z]/;
    const hasNumber = /[0-9]/;
    const hasSpecialChar = /[!@#$%^&*]/;
    const minLength = /^.{5,}$/; // At least 8 characters
     let isValid = true;
        let feedback = [];

        if (!minLength.test(password)) {
            isValid = false;
            feedback.push("Password must be at least 8 characters long.");
        }
  
        if (!hasNumber.test(password)) {
            isValid = false;
            feedback.push("Password must contain at least one number.");
        }
   

        return { isValid, feedback };
}