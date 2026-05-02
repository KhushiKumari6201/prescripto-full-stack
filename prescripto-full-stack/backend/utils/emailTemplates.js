export const doctorEmailTemplate = (userName, date) => {
  return `
    <div style="font-family: Arial; padding: 20px;">
      <h2 style="color:#2E86C1;">New Appointment Booked</h2>
      <p>Hello Doctor,</p>
      <p><b>${userName}</b> has booked an appointment.</p>
      <p><b>Date:</b> ${date}</p>
      <br/>
      <button style="padding:10px 20px; background:#28B463; color:white; border:none; border-radius:5px;">
        Check Dashboard
      </button>
    </div>
  `;
};

export const userEmailTemplate = (doctorName) => {
  return `
    <div style="font-family: Arial; padding: 20px;">
      <h2 style="color:#28B463;">Appointment Confirmed ✅</h2>
      <p>Hello,</p>
      <p>Your appointment has been accepted by <b>Dr. ${doctorName}</b>.</p>
      <br/>
      <button style="padding:10px 20px; background:#2E86C1; color:white; border:none; border-radius:5px;">
        View Appointment
      </button>
    </div>
  `;
};