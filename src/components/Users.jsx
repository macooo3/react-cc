function User({id, name, username}){
return ( // <div>
    //   {users.length > 0 ? <h1>{users[0]?.username}</h1> : <h1>Loading...</h1>}
    // </div>

       <div style={{ border: "1px solid red", margin: "10px, 5px" }}>
          <div>{name}</div>
          <div>{username}</div>
          <div>{id}</div>
        </div>
    )
}

export default User;