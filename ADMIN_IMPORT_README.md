# Admin Portal – CSV Import & Train

## Template file: `admin_udemy_courses_template.csv`

Use this **Udemy-style CSV** for Admin → Import. It has exactly the columns required by the backend.

### Required columns (order matters)

| Column # | Column name         | Example                    |
|----------|---------------------|----------------------------|
| 1        | course_id           | java-pro                   |
| 2        | course_title        | Java Programming Masterclass |
| 3        | url                 | https://www.udemy.com/...  |
| 4        | is_paid             | True / False               |
| 5        | price               | 0 or number                |
| 6        | num_subscribers     | 12500                      |
| 7        | num_reviews         | 3200                       |
| 8        | num_lectures        | 120                        |
| 9        | level               | Professional               |
| 10       | content_duration    | 40h                        |
| 11       | published_timestamp | 2026-01-15T00:00:00Z       |
| 12       | subject             | CSE                        |

### Steps

1. **Open in Excel**  
   Open `admin_udemy_courses_template.csv` in Excel. Edit rows or add more courses. Keep the **first row as header** and the **same 12 columns in the same order**.

2. **Save as CSV**  
   Save as CSV (UTF-8) so the admin upload accepts it.

3. **Admin Portal → Import**  
   - Go to **Admin** → **Import** (or the upload section).  
   - Click **Upload** and select your CSV file.  
   - Upload runs; new rows are imported (existing `course_id` are skipped).

4. **Train the model**  
   - Go to **Admin** → **Model** (or the training section).  
   - Click **Train** so the recommendation model trains on the imported courses (and interactions).  
   - After training, accuracy and recommendations use the new data.

### Notes

- **course_id** must be unique (e.g. `java-pro`, `python-bootcamp`). These IDs are used in app URLs and enrollments.
- The template already includes: `java-pro`, `python-bootcamp`, `web-dev-full`, `deep-learning`, `digital-marketing` so they match the app’s course detail pages.
- You can add more rows with the same 12 columns; do not remove or reorder columns.
