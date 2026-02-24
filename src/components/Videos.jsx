import videos from '../data/videos.json'
function Videos() {
    return (
        <div>
            <h1>videos</h1>
            <ul className="image-list">
                {videos.videos.map(vid => <li className="list-item" key={vid.id}><img className="item-image" src={vid.url} alt={vid.title} />{vid.title}</li>)}
            </ul>
        </div>
    )
}


export default Videos;