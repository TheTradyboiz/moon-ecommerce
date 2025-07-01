export default function (email: Branded.Email) {
    const [user, domain] = email.split("@");
    const maskedUser = `${user.slice(0, 2)}***`;
    return `${maskedUser}@${domain}`;
}
