package repository

import (
	"database/sql"
	"scheduler/model"
)

type AppointmentRepository struct {
	DB *sql.DB
}

func (r *AppointmentRepository) GetAll() ([]model.Appointment, error) {

	rows, err := r.DB.Query(
		"SELECT id,title,description,start_time,end_time FROM appointments",
	)

	if err != nil {
		return nil, err
	}

	defer rows.Close()

	var appointments []model.Appointment

	for rows.Next() {

		var a model.Appointment

		if err := rows.Scan(
			&a.ID,
			&a.Title,
			&a.Description,
			&a.StartTime,
			&a.EndTime,
		); err != nil {
			return nil, err
		}
		
		appointments = append(appointments, a)
	}

	return appointments, nil
}

func (r *AppointmentRepository) Create(a model.Appointment) error {

	_, err := r.DB.Exec(

		"INSERT INTO appointments(id,title,description,start_time,end_time) VALUES (?,?,?,?,?)",

		a.ID,
		a.Title,
		a.Description,
		a.StartTime,
		a.EndTime,
	)

	return err
}

func (r *AppointmentRepository) Delete(id string) error {

	_, err := r.DB.Exec(

		"DELETE FROM appointments WHERE id=?",
		id,
	)

	return err
}

func (r *AppointmentRepository) Update(a model.Appointment) error {

	_, err := r.DB.Exec(

		`UPDATE appointments 
		 SET title=?,description=?,start_time=?,end_time=? 
		 WHERE id=?`,

		a.Title,
		a.Description,
		a.StartTime,
		a.EndTime,
		a.ID,
	)

	return err
}

func (r *AppointmentRepository) HasConflict(startTime string, endTime string) (bool, error) {

	query := `
	SELECT COUNT(*)
	FROM appointments
	WHERE start_time < ?
	AND end_time > ?
	`

	var count int

	err := r.DB.QueryRow(query, endTime, startTime).Scan(&count)

	if err != nil {
		return false, err
	}

	return count > 0, nil
}