import Header from './Header.js';
import Post from './Post.js';
import './App.css';
 import SideMenu  from './SideMenu.js';

function App() {
  return (
     <div className='App'>
      {/* header */}
      <Header />

      {/* post & side menu */}
      <div style={{ display:'flex', flexDirection:'row', justifyContent:'center' }}>
        <div style={{ display:'flex', width:'60%'}}>
            {/* posts */}
      <div style={{ width:'70%'}}>
      <Post Title="This is the post 1 title" content="This is the post content" />
      <Post  content="This is the post content" />
      <Post Title="This is the post 3 title"  />
      <Post Title="This is the post 4 title" content="This is the post content" />
      </div>
      {/* end posts */}
      {/* SideMenu */}
      <div style={{width:'30%'}}>
       <SideMenu />
      </div>
      {/*  end SideMenu */}
        </div>
      </div>
   
    </div>
    
  );
} 

export default App;
