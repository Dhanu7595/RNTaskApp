import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const BASE_URL = "https://apihrms.cdat.work";


export const fetchYears = createAsyncThunk(
  "attendance/fetchYears",
  async () => {
    const response = await fetch(
      `${BASE_URL}/CommonDDLData/Get_DDL_M_FinancialYear_Select?M_UserID=7&Flag=Master`
    );
    const data = await response.json();
    return data?.Data || data;
  }
);


export const fetchMonths = createAsyncThunk(
  "attendance/fetchMonths",
  async () => {
    const response = await fetch(
      `${BASE_URL}/CommonDDLData/Get_DDL_M_Month_Select?M_UserID=7&Language=English&Flag=Master`
    );
    const data = await response.json();
    return data?.Data || data;
  }
);


export const fetchAttendance = createAsyncThunk(
  "attendance/fetchAttendance",
  async ({ yearId, monthId, employeeId }) => {
    const response = await fetch(
      `${BASE_URL}/Transaction/GET_APK_T_Employee_Attendance_Select?M_FinancialYearID=${yearId}&M_MonthID=${monthId}&T_Employee_AttendanceID=0&AttendanceDate=&M_EmployeeID=${employeeId}&M_UserID=0&Flag=MonthlyAttendance&Language=Marathi&Top=10`
    );

    const data = await response.json();

    const list =
      data?.Data?.Table ||
      data?.Data ||
      (Array.isArray(data) ? data : []);

    return Array.isArray(list) ? list : [];
  }
);

const attendanceSlice = createSlice({
  name: "attendance",
  initialState: {
    years: [],
    months: [],
    attendanceList: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder


      .addCase(fetchYears.fulfilled, (state, action) => {
        state.years = action.payload;
      })

      .addCase(fetchMonths.fulfilled, (state, action) => {
        state.months = action.payload;
      })

      .addCase(fetchAttendance.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAttendance.fulfilled, (state, action) => {
        state.loading = false;
        state.attendanceList = action.payload;
      })
      .addCase(fetchAttendance.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default attendanceSlice.reducer;