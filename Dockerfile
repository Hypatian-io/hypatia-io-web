# Use an official Nginx image to serve the React app
FROM nginx:alpine

# Set the working directory to Nginx's static files location
WORKDIR /usr/share/nginx/html

# Remove the default Nginx configuration
RUN rm -rf ./*

# Copy the React app build files to Nginx
COPY dist/ .

# Expose port 80
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
