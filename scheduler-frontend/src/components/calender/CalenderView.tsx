import { Calendar, momentLocalizer, type Event } from "react-big-calendar"
import moment from "moment"
import withDragAndDrop from "react-big-calendar/lib/addons/dragAndDrop"
import "react-big-calendar/lib/css/react-big-calendar.css"
import "react-big-calendar/lib/addons/dragAndDrop/styles.css"

const localizer = momentLocalizer(moment)

// 1. Define exactly what a Calendar Event looks like
interface CalendarEvent extends Event {
  id: string;
  title: string;
  start: Date;
  end: Date;
}

const DnDCalendar = withDragAndDrop<CalendarEvent>(Calendar) // 2. Pass the type here

interface Props {
  appointments: any[]
  onUpdate: (id: string, start: Date, end: Date) => void
}

const CalendarView = ({ appointments, onUpdate }: Props) => {

  // 3. Ensure the mapped events match the interface
  const events: CalendarEvent[] = appointments.map((a) => ({
    id: a.id,
    title: a.title,
    start: new Date(a.startTime),
    end: new Date(a.endTime)
  }))

  const handleEventDrop = ({ event, start, end }: any) => {
    onUpdate(event.id, start as Date, end as Date)
  }

  return (
    <div style={{ height: "80vh" }}>
      <DnDCalendar
        localizer={localizer}
        events={events}
        startAccessor="start" // This will now be valid
        endAccessor="end"     // This will now be valid
        selectable
        onEventDrop={handleEventDrop}
        style={{ height: "100%" }}
      />
    </div>
  )
}

export default CalendarView
