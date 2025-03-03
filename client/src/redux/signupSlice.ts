import { createSlice, PayloadAction } from "@reduxjs/toolkit";


interface User {
  tenantEmail: string;
  password: string;
}
interface SignupState {
  formData: {
    tenantName: string;
    tenantEmail: string;
    password: string;
    repeatPassword: string;
    tenantPhone: number;
    tenantPhoneCountryCode: number;
    captcha: string;
   
  };

  validation: {
    tenantName: boolean;
    tenantEmail: boolean;
    password: boolean;
    repeatPassword: boolean;
    tenantPhone: boolean;
    tenantPhoneCountryCode: boolean;
    captcha: boolean;
  };
  showPassword: boolean;
  showRepeatPassword: boolean;
  captchaText: string;
  activeStep: number;
  user: User;
}

const initialState: SignupState = {
  formData: {
    tenantName: "",
    tenantEmail: "",
    password: "",
    repeatPassword: "",
    tenantPhone: 0,
    tenantPhoneCountryCode: 0,
    captcha: "",
    
  },
  validation: {
    tenantName: true,
    tenantEmail: true,
    password: true,
    repeatPassword: true,
    tenantPhone: true,
    tenantPhoneCountryCode: true,
    captcha: true,
  },
  showPassword: false,
  showRepeatPassword: false,
  captchaText: "",
  activeStep: 0,
  user: {
    tenantEmail: "",
    password: "",
  },
};

const signupSlice = createSlice({
  name: "signup",
  initialState,
  reducers: {

    updateField(state, action) {
      const { name, value } = action.payload;
      state.formData[name] = value;
    },
    validateField: (state, action: PayloadAction<{ name: string; value: string }>) => {
      const { name, value } = action.payload;
      let isValid = true;

      if (name === "tenantEmail") {
        isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      } else if (name === "password") {
        isValid = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,14}$/.test(value);
      } else if (name === "repeatPassword") {
        isValid = value === state.formData.password;
      } else if (name === "tenantPhone") {
        isValid = /^[0-9]{10}$/.test(value);
      } else if (name === "captcha") {
        isValid = value === state.captchaText;
      }

      state.validation[name as keyof SignupState["validation"]] = isValid;
    },
    togglePasswordVisibility: (state) => {
      state.showPassword = !state.showPassword;
    },
    toggleRepeatPasswordVisibility: (state) => {
      state.showRepeatPassword = !state.showRepeatPassword;
    },
    generateCaptcha: (state) => {
      const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz1234567890";
      let captcha = "";
      for (let i = 0; i < 6; i++) {
        captcha += characters.charAt(Math.floor(Math.random() * characters.length));
      }
      state.captchaText = captcha;
    },
    setActiveStep: (state, action: PayloadAction<number>) => {
      state.activeStep = action.payload;
    },
    setSignupDetails: (state, action: PayloadAction<User>) => {
      const { tenantEmail, password } = action.payload;
      console.log("action.payload", action.payload);
      state.user = {
        tenantEmail,
        password,
      };
    },
    resetSignupDetails: (state) => {
      state.user = {
        tenantEmail: "",
        password: "",
      };
    },
  },
});

export const {
  updateField,
  validateField,
  togglePasswordVisibility,
  toggleRepeatPasswordVisibility,
  generateCaptcha,
  setActiveStep,
  setSignupDetails,
  resetSignupDetails,
} = signupSlice.actions;

export const getSignupDetails = (state: { signup: SignupState }) => state.signup.user;

export default signupSlice.reducer;