export default function GuestDetails({ selectedGuest, setSelectedGuest}) {
  return (
    <section className="guestDetails">
      {!selectedGuest ? (
        <h2>Select a guest to learn more details.</h2>
      ) : (
        <div>
            <h2>Guest Details:</h2>
          <p>
            <b>Name:</b> {selectedGuest.name}
          </p>
          <p>
            <b>Email:</b> {selectedGuest.email}
          </p>
          <p>
            <b>Phone:</b> {selectedGuest.phone}
          </p>
          <p>
            <b>Job: </b>{selectedGuest.job}
          </p>
          <p>
            <b>Bio:</b> {selectedGuest.bio}
          </p>
          <button onClick={()=> setSelectedGuest(!selectedGuest)}>Back</button>
        </div>
      )}
    </section>
  );
}
