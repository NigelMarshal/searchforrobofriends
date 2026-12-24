const Scroll = (props) =>{
  return (
    <div role='region' aria-label='Robots' tabIndex={0} style={{overflowY: 'scroll', border: '5px solid black', height: '800px'}}>
      {props.children}
    </div>
  );
};

export default Scroll;
