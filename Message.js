// just wraps whatever we put inside it we pass that via children
function Message(props) {
  return <div>{props.children}</div>;
}
