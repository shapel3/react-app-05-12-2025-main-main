import {useState} from 'react';
import PropTypes from 'prop-types';


const MouseTracker = (props) => {
    const {render} = props;
    const [position, setPosition] = useState({x:0, y:0});
    const changePosition= (event) =>{
        console.log((event.nativeEvent));
        setPosition({x: event.nativeEvent.offsetX, y: event.nativeEvent.offsetY})
    }
    return (
        <div style={{height:'25vh', backgroundColor: 'aqua'}} onMouseMove={changePosition}>
            {render(position)}
        </div>
    );
};


MouseTracker.propTypes = {
   render: PropTypes.func,
};


export default MouseTracker;
