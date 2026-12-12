import { Item, EventSpan, EventTitle } from "./Event.styled";

export function Event({
  name,
  location,
  speaker,
  time,
  Location,
  Speaker,
  DateLabel,
  Time,
}) {
  const start = new Date(time.start);
  const end = new Date(time.end);

  const formattedDate = start.toLocaleDateString("fr-FR");

  const formattedStart = start.toLocaleTimeString("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const formattedEnd = end.toLocaleTimeString("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <Item>
      <EventTitle>{name}</EventTitle>

      <EventSpan>
        {Location}: {location}
      </EventSpan>

      <EventSpan>
        {Speaker}: {speaker}
      </EventSpan>

      <EventSpan>
        {DateLabel}: {formattedDate}
      </EventSpan>

      <EventSpan>
        {Time}: {formattedStart} - {formattedEnd}
      </EventSpan>
    </Item>
  );
}
