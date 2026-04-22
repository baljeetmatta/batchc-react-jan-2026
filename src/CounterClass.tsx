import React from "react";
type StateType={
    count:number
}
class CounterClass extends React.Component<{},StateType>
{

    constructor(props:{})
    {
        super(props);
        this.state={count:1};

    }
    handleCounter=()=>{
            this.setState((prev)=>({count:prev.count+1}));

    }
    componentDidMount(): void {
        setInterval(this.handleCounter,1000);

    }
    render(){

        return (
            <>
            {this.state.count}
            </>
        )
    }


}
export default CounterClass;
