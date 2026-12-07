function UserList() {
    const users = [
        {id: 101, name: 'Alice', role:'Designer'},
        {id: 102, name: 'Bob', role:'Developer'},
        {id: 103, name: 'Chalie', role:'Manager'},
    ];

    return (
        <div>
            {users.map((user) => (
                <div key={user.id}>
                    <h2>{user.name}</h2>
                    <p>{user.role}</p>
                </div>
            ))}
        </div>
    );
}
export default UserList;