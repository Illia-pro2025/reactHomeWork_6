import { List } from "./EventList.styled";
import { Event } from "../Event/Event";
import {
  CiLocationOn,
  CiFaceSmile,
  CiCalendarDate,
  CiClock2,
} from "react-icons/ci";
export function EventList({ data }) {
  return (
    <List>
      {data.map((item) => {
        return (
          <Event
            item={item.id}
            {...item}

            
              Location= {<CiLocationOn/>}
              Speaker= {<CiFaceSmile/>}
              DateLabel= {<CiCalendarDate/>}
              Time= {<CiClock2/>}
           
          />
        );
      })}
    </List>
  );
}
