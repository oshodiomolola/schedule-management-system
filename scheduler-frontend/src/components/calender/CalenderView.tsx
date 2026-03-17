import { Calendar, momentLocalizer, type Event } from "react-big-calendar";
import moment from "moment";
import withDragAndDrop from "react-big-calendar/lib/addons/dragAndDrop";
import "react-big-calendar/lib/css/react-big-calendar.css";
import "react-big-calendar/lib/addons/dragAndDrop/styles.css";

const localizer = momentLocalizer(moment);

interface CalendarEvent extends Event {
  id: string;
  title: string;
  start: Date;
  end: Date;
}

const DnDCalendar = withDragAndDrop<CalendarEvent>(Calendar);

interface Props {
  appointments: any[];
  onUpdate: (id: string, start: Date, end: Date) => void;
}

const CalendarView = ({ appointments, onUpdate }: Props) => {
  const events: CalendarEvent[] = appointments.map((a) => ({
    id: a.id,
    title: a.title,
    start: new Date(a.startTime),
    end: new Date(a.endTime),
  }));

  const handleEventDrop = ({ event, start, end }: any) => {
    onUpdate(event.id, start as Date, end as Date);
  };

  return (
    <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-900 p-4 shadow-xl">
      <div className="h-[75vh] overflow-hidden rounded-xl">
        <DnDCalendar
          localizer={localizer}
          events={events}
          startAccessor="start"
          endAccessor="end"
          selectable
          onEventDrop={handleEventDrop}
          style={{ height: "100%" }}
          eventPropGetter={() => ({
            style: {
              backgroundColor: "#7c3aed",
              borderRadius: "8px",
              border: "none",
              color: "white",
              padding: "4px 6px",
            },
          })}
        />
      </div>
    </div>
  );
};

export default CalendarView;