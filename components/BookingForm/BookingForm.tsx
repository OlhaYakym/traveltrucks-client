import { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import styles from "./BookingForm.module.css";

export default function BookingForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    comment: "",
  });
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    alert("Form submitted!");
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <h3>Book your campervan now</h3>
      <p className={styles.subTitle}>
        Stay connected! We are always ready to help you.
      </p>
      <input
        type="text"
        name="name"
        placeholder="Name*"
        value={formData.name}
        onChange={handleChange}
        className={styles.input}
        required
      />
      <input
        type="email"
        name="email"
        placeholder="Email*"
        value={formData.email}
        onChange={handleChange}
        className={styles.input}
        required
      />
      <div className={styles.datePickerWrapper}>
        <DatePicker
          selected={selectedDate}
          onChange={(date) => setSelectedDate(date)}
          placeholderText="Booking date*"
          dateFormat="dd.MM.yyyy"
          minDate={new Date()}
          className={styles.input}
          calendarClassName={styles.calendar}
          required
        />
      </div>
      <textarea
        name="comment"
        placeholder="Comment"
        value={formData.comment}
        onChange={handleChange}
        className={styles.textarea}
        rows={4}
      />
      <button type="submit" className={styles.submitBtn}>
        Send
      </button>
    </form>
  );
}
