export default function (email: Branded.Email) {
    const [user, domain] = email.split("@");

    if (!user || !domain)
        return `${email.slice(1, 3)}***`;

    const maskedUser = `${user.slice(0, 2)}***`;
    return `${maskedUser}@${domain}`;
}
