import React from "react";
import "./App.css";
import Card from "react-bootstrap/Card";


class Subsection extends React.Component {
  getTimes() {
    let subsectionTimes = this.props.data.time;

    const times = Object.keys(subsectionTimes).map((day) => {
      return (
        <li key={day}>
          {day}: {subsectionTimes[day]}
        </li>
      );
    });

    return times;
  }

  render() {
    let course = this.props.courseKey;
    let section = this.props.sectionKey;
    let subsection = this.props.data.number;
    let location = this.props.data.location;
    let listKey = [course, section, subsection].join("-");

    return (
      <div>
        <Card  style={{backgroundColor:'#1266F1'}}>
          <Card.Title className="d-flex justify-content-between" style={{color:'white'}}>
            {subsection}
          </Card.Title>
          <Card.Subtitle style={{color:'white'}}>
            Location: {location}
          </Card.Subtitle>
          <div style={{color:'white'}}>
            Meeting Times
            <ul>{this.getTimes()}</ul>
          </div>
        </Card>
        <br></br>
      </div>
    );
  }
}

export default Subsection;
