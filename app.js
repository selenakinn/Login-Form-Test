export default function App() {
  return (<form>
    <h1>Login</h1>
    <label htmlFor="email">Email</label>
    <input data-cy="form-email" id="email" type="text" name="email"/>
     <label htmlFor="password">Password</label>
    <input data-cy="form-password" id="password" type="password" name="password"/>
      <button data-cy="form-submit" onClick={(event)=> {
    event.preventDefault();
    alert("Form başarı ile gönderildi")}}type="submit">Giriş</button>
  </form>)
}
