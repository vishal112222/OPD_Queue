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
    user: User;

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
}

const initialState: SignupState = {
  formData: {
    tenantName: "",
    tenantEmail: "",
    password: "",
    repeatPassword: "",
    tenantPhone: 0,
    tenantPhoneCountryCode: 91,
    captcha: "",
    user: {
      tenantEmail: "",
      password: "",
    },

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
  
};

const signupSlice = createSlice({
  name: "signup",
  initialState,
  reducers: {

    updateField(state, action: PayloadAction<{ name: keyof SignupState["formData"]; value: string | number }>) {
      const { name, value } = action.payload;
      (state.formData[name] as typeof value) = value;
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
      state.formData.user = {
        tenantEmail,
        password,
      };
    },
    resetSignupDetails: (state) => {
      state.formData.user = {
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

export const getSignupDetails = (state: { signup: SignupState }) => state.signup.formData.user;

export default signupSlice.reducer;