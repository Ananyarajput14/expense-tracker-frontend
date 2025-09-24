export const BASE_URL = "http://localhost:8000";

export const API_PATHS = {
    AUTH:{
        LOGIN: "/login",
        REGISTER: "/register",
        GET_USER_INFO: "/getUser"
    },
    DASHBOARD:{
        GET_DATA: "/dashboardData",
    },
    INCOME:{
        ADD_INCOME: "/addIncome",
        GET_INCOME: "/getIncome",
        DELETE_INCOME: (id)=>`/deleteIncome/${id}`,
        DOWNLOAD_INCOME: "/downloadExcel",
    },
    EXPENSE:{
        ADD_EXPENSE: "/addExpense",
        GET_EXPENSE: "/getExpense",
        DELETE_EXPENSE:(id)=> `/deleteExpense/${id}`,
        DOWNLOAD_EXPENSE: "/download",
    },
    IMAGE:{
        UPLOAD_IMAGE: "/upload",
    }
};