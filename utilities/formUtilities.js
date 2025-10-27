const validator = require('validator');

export const handleChange = (field, setStateFunction, state, value) => {
   
  setStateFunction({
    ...state,
    [field]: value,
  });
};

export const handleUsernameValidation = (formData, setStateFunction) => {
  if (!formData.username) {
    setStateFunction((prevErrors) => ({
      ...prevErrors,
      username: "Email ID is required",
    }));
    return false;
  } else if (!validator.isEmail(formData.username)) {
    setStateFunction((prevErrors) => ({
      ...prevErrors,
      username: "Invalid email format",
    }));
    return false;
  } else {
    return true;
  }
};

export const handleLoginPasswordValidation = (formData, setStateFunction) => {
    if (!formData.password) {
      setStateFunction((prevErrors) => ({
        ...prevErrors,
        password: "Password is required",
      }));
      return false;
    } else {
      return true;
    }
  };

export const handleNameValidation = (formData, setStateFunction) => {
  if (!formData.name) {
    setStateFunction((prevErrors) => ({
      ...prevErrors,
      name: "Name is required",
    }));
    return false;
  } else {
    return true;
  }
};
 
  export const handlePasswordValidation = (formData, setStateFunction) => {
    if (!formData.password) {
      setStateFunction((prevErrors) => ({
        ...prevErrors,
        password: "Password is required",
      }));
      return false;
    } else if (formData.password) {
        var re =  /^(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{6,16}$/;
        if(!re.test(formData.password)){
          console.log('pass valid failed');
            setStateFunction((prevErrors) => ({
            ...prevErrors,
            password: "Password should contain upper case, lower case, number and special characters",
            }))
            return false;
        }
        return true;
      } else {
      return true;
    }
  };
  export const handleConfirmPasswordValidation = (formData, setStateFunction) => {
    if (!formData.confirmpassword) {
      setStateFunction((prevErrors) => ({
        ...prevErrors,
        confirmpassword: "Confirm Password is required",
      }));
      return false;
    } else if (formData.confirmpassword) {
        var re =  /^(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{6,16}$/;
        if(!re.test(formData.confirmpassword)){
          console.log('pass valid failed');
            setStateFunction((prevErrors) => ({
            ...prevErrors,
            confirmpassword: "Confirm Password should contain upper case, lower case, number and special characters",
            }))
            return false;
        }
        return true;
      } else {
      return true;
    }
    
  };
  export const handleConfirmValidation = (password, confirmpassword, setStateFunction) => {
    let isValidPassword = true;
    if (password == '') {
      setStateFunction((prevErrors) => ({
        ...prevErrors,
        password: "Password is required.",
      }));
      isValidPassword = false;
    }
    else {
      var re = /^(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{6,16}$/;
      if (!re.test(password)) {
        console.log('pass valid failed');
        setStateFunction((prevErrors) => ({
          ...prevErrors,
          password: "Password should contain upper case, lower case, number and special characters",
        }))
      }
      else {
        setStateFunction((prevErrors) => ({
          ...prevErrors,
          password: "",
        }));
      }
    }
    if (confirmpassword == '') {
      setStateFunction((prevErrors) => ({
        ...prevErrors,
        confirmpassword: "Confirm Password is required.",
      }));
      isValidPassword = false;
    } else {
      setStateFunction((prevErrors) => ({
        ...prevErrors,
        confirmpassword: "",
      }));
    }
    if (password != confirmpassword) {
      setStateFunction((prevErrors) => ({
        ...prevErrors,
        confirmpassword: "Password and Confirm Password should match.",
      }));
      isValidPassword = false;
    }
      return isValidPassword;
    
  };

  export const handlePasswordStrength = (formData, setStateFunction) => {
    if (formData.password) {
        if (newSuggestions.length === 0) { 
            setStrength('Very Strong'); 
        } 
        else if (newSuggestions.length <= 1) { 
            setStrength('Strong') 
        } 
        else if (newSuggestions.length <= 2) { 
            setStrength('Moderate') 
        } 
        else if (newSuggestions.length <= 3) { 
            setStrength('Weak') 
        } 
        else { 
            setStrength('Too Weak') 
        } 
    } 
  };