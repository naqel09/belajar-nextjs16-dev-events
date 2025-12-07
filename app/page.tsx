import EventCard from "@/components/EventCard"
import ExploreBtn from "@/components/ExploreBtn"
import events from "@/lib/constanta"


const page = () => {
  return (
    <div>
      <section>
        <h1 className="text-center">The Hub for every Dev <br /> Event You Can't Miss</h1>
        <p className="text-center mt-5">Hackathons, Meetups, and Conferencess, All in One Place</p>
        
        <ExploreBtn/>
        <div className="mt-20 space-y-7">
          <h3>Featured Events</h3>
          <ul className="events list-none">
            {events.map((event)=>(
              <li key={event.title}>
                {/* kalau menggunakan {...event} sama saja kalau kita menulis <eventcard title:{eventbla} image:{event.image} */}
                <EventCard  {...event}/> 
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}

export default page
