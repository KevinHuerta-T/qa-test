import { BookingClient, type Booking } from '../../api/booking-client';

describe('Booking lifecycle', () => {
  const client = new BookingClient();
  let token: string;
  let bookingId: number | undefined;
  let deleted: boolean;

  beforeEach(() => {
    token = '';
    bookingId = undefined;
    deleted = false;
  });

  afterEach(() => {
    if (bookingId !== undefined && !deleted && token) {
      const id = bookingId;
      return client.delete(id, token).then(() =>
        client.read(id).then(response => {
          expect(response.status, 'cleanup GET status').to.equal(404);
        }),
      );
    }
  });

  it('authenticates, creates, reads, updates, and deletes its own booking', () => {
    const original: Booking = {
      firstname: 'QA', lastname: `Automation-${crypto.randomUUID()}`,
      totalprice: 250, depositpaid: true,
      bookingdates: { checkin: '2027-06-10', checkout: '2027-06-12' },
      additionalneeds: 'Breakfast',
    };
    let updated: Booking;

    return client.authenticate()
      .then(response => {
        expect(response.status, 'authentication status').to.equal(200);
        expect(response.body.token).to.be.a('string').and.not.be.empty;
        token = response.body.token;
        return client.create(original);
      })
      .then(response => {
        const id = response.body.bookingid;
        if (Number.isInteger(id) && id > 0) bookingId = id;
        expect(response.status, 'create status').to.equal(200);
        expect(bookingId).to.be.a('number');
        expect(response.body.booking).to.deep.equal(original);
        return client.read(bookingId!);
      })
      .then(response => {
        expect(response.status, 'read status').to.equal(200);
        expect(response.body).to.deep.equal(original);
        updated = {
          ...response.body,
          bookingdates: { ...response.body.bookingdates, checkout: '2027-06-15' },
        };
        return client.update(bookingId!, updated, token);
      })
      .then(response => {
        expect(response.status, 'update status').to.equal(200);
        expect(response.body).to.deep.equal(updated);
        return client.read(bookingId!);
      })
      .then(response => {
        expect(response.status, 'read updated booking status').to.equal(200);
        expect(response.body).to.deep.equal(updated);
        return client.delete(bookingId!, token);
      })
      .then(response => {
        expect(response.status, 'delete status').to.equal(201);
        return client.read(bookingId!);
      })
      .then(response => {
        expect(response.status, 'deleted booking status').to.equal(404);
        deleted = true;
      });
  });
});
