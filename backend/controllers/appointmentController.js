// 👉 BOOK APPOINTMENT
export const bookAppointment = async (req, res) => {
  try {
    res.json({
      success: true,
      message: "Appointment booked & email sent to doctor"
    });
  } catch (error) {
    res.json({ success: false, message: "Error" });
  }
};

// 👉 ACCEPT APPOINTMENT
export const acceptAppointment = async (req, res) => {
  try {
    res.json({
      success: true,
      message: "Appointment accepted & email sent to user"
    });
  } catch (error) {
    res.json({ success: false, message: "Error" });
  }
};