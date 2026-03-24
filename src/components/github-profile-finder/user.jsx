export default function User({user})
{
    const {avatar_url, followers,following, public_repos, url, name, login,created_at } = user;

    const createdDate = new Date(created_at);

    return (
        <div className="user">
            <div>
                <img src={avatar_url} alt="User" />
            </div>

        <div className="name-container">
            <a href={`https://github.com/${login}`}>  {name || login} </a>
            <p>User joined on {`${createdDate.getDate()} ${createdDate.toLocaleString('en-US' ,{
                month:'short'
               })} ${createdDate.getFullYear()}`}
               </p>
        </div>

        <div className="profile-info">
            <div className="profile-item">
                <p className="label">Public Repos</p>
                <p className="value">{public_repos}</p>
            </div>
            <div className="profile-item">
                <p className="label">Followers</p>
                <p className="value">{followers}</p>
            </div>
            <div className="profile-item">
                <p className="label">Following</p>
                <p className="value">{following}</p>
            </div>
        </div>


    </div>
)}

