function anotherInsecurePassword() {
  // GOOD: the random suffix is cryptographically secure
  var suffix = crypto.getRandomValues(new Uint32Array(1))[0].toString(16);
  var password = "sssAAAA" + suffix;
  return password;
}