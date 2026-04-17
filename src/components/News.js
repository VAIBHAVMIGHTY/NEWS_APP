import React, { Component } from 'react'
import Newsitem from './Newsitem'
import Spinner from './Spinner';
import PropTypes from 'prop-types';


export class News extends Component {
 
 static defaultProps={
    pageSize:5,
    country:'in',
    category:'sports'
  }
  constructor() {
    super();
    console.log("hii hello");
    this.state={
      articles:[],
      loading:true,
      page:1,
    }
  }
 
PreviousButton=async()=>{
  console.log("previous button");
  let url=`https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=cf98e9c080b5411da9fc2909ccb47b2d&page=${this.state.page-1}&pageSize=${this.props.pageSize}`;
  this.setState({loading:true})
    let data= await fetch(url);
    let parsedData=await data.json();
    console.log(parsedData)
    this.setState({
      page:this.state.page-1,
      articles:parsedData.articles,
      loading:false
    })
}

NextButton=async ()=>{
  if(!(this.state.page+1>Math.ceil(this.state.totalResults/this.props.pageSize))){
  console.log("Next button");
  let url=`https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=cf98e9c080b5411da9fc2909ccb47b2d&page=${this.state.page+1}&pageSize=${this.props.pageSize}`;
  this.setState({loading:true})
    let data= await fetch(url);
    let parsedData=await data.json();
    console.log(parsedData)
    this.setState({
      page:this.state.page+1,
      articles:parsedData.articles,
      loading:false
    })
  }
}
  async componentDidMount(){
    let url=`https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=cf98e9c080b5411da9fc2909ccb47b2d&pageSize=${this.props.pageSize}`;
    this.setState({loading:true})
    let data= await fetch(url);
    let parsedData=await data.json();
    console.log(parsedData)
    this.setState({articles:parsedData.articles,totalResults:parsedData.totalResults,loading:false})
  }
  render() {
    return (
      <div className="container my-3">
      <h1 className='text-center my-3' style={{margin:'35px 0'}}>NEWSMONKEY-TOP HEADLINES</h1>
      <div className="text-center">{this.state.loading && <Spinner/>}</div>
      <div className="row">
        {!this.state.loading && this.state.articles.map((element) => {
          return <div className="col-md-4" key={element.url}>
            <Newsitem title={element.title?element.title.slice(0,45):""} description={element.description?element.description.slice(0,88):""} imageUrl={element.urlToImage?element.urlToImage:"https://wgntv.com/wp-content/uploads/sites/5/2022/08/recall-1.jpg?w=1280"} url={element.url} />
          </div>
        })}
      </div>
      <div className="d-flex justify-content-between">
      <button type="button" disabled={this.state.page<=1} className="btn btn-dark" onClick={this.PreviousButton}>previous</button>
      <button type="button" disabled={this.state.page+1>Math.ceil(this.state.totalResults/this.props.pageSize)} className="btn btn-dark" onClick={this.NextButton}>next</button>
      </div>
      </div>

    )
  }
}

export default News
